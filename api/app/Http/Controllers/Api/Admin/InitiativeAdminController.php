<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Initiative;
use Illuminate\Validation\Rule;

class InitiativeAdminController extends CrudController
{
    protected function model(): string
    {
        return Initiative::class;
    }

    protected function rules(?int $id = null): array
    {
        return [
            'slug' => ['required', 'alpha_dash', 'max:80', Rule::unique('initiatives')->ignore($id)],
            'title' => ['required', 'string', 'max:120'],
            'by' => ['nullable', 'string', 'max:160'],
            'summary' => ['required', 'string', 'max:1000'],
            'when_label' => ['nullable', 'string', 'max:160'],
            // A page on this site ("/cultural-night") or a full web address
            'link' => ['nullable', 'string', 'max:255', 'regex:#^(/|https?://)#'],
            'color' => ['required', Rule::in(ProgramAdminController::COLORS)],
            'published' => ['boolean'],
            'sort_order' => ['integer'],
        ];
    }
}
