<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Support\ApiResponse;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

/**
 * Shared list / create / update / delete for simple content (programs, initiatives, FAQ).
 * A child class only says which model it manages and which fields are allowed.
 */
abstract class CrudController extends Controller
{
    /** @return class-string<Model> */
    abstract protected function model(): string;

    /** Laravel validation rules. $id is set when updating (for "unique" rules). */
    abstract protected function rules(?int $id = null): array;

    public function index()
    {
        return ApiResponse::ok($this->model()::orderBy('sort_order')->orderBy('id')->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->rules());
        // New items go to the end of the list unless an order was given.
        $data['sort_order'] ??= (int) $this->model()::max('sort_order') + 1;

        return ApiResponse::ok($this->model()::create($data), 201);
    }

    public function update(Request $request, int $id)
    {
        $item = $this->model()::findOrFail($id);
        // "sometimes": only check the fields that were actually sent.
        $rules = array_map(fn ($r) => array_merge(['sometimes'], (array) $r), $this->rules($id));
        $item->update($request->validate($rules));

        return ApiResponse::ok($item->fresh());
    }

    public function destroy(int $id)
    {
        $this->model()::findOrFail($id)->delete();

        return ApiResponse::ok(null, message: 'Deleted.');
    }

    /** PUT .../order with { "ids": [3, 1, 2] } saves a new order. */
    public function reorder(Request $request)
    {
        $ids = $request->validate(['ids' => ['required', 'array'], 'ids.*' => ['integer']])['ids'];
        foreach ($ids as $position => $id) {
            $this->model()::whereKey($id)->update(['sort_order' => $position]);
        }

        return $this->index();
    }
}
