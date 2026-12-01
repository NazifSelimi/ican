<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Faq;

class FaqAdminController extends CrudController
{
    protected function model(): string
    {
        return Faq::class;
    }

    protected function rules(?int $id = null): array
    {
        return [
            'question' => ['required', 'string', 'max:255'],
            'answer' => ['required', 'string', 'max:2000'],
            'published' => ['boolean'],
            'sort_order' => ['integer'],
        ];
    }
}
