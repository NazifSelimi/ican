<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Program;
use Illuminate\Validation\Rule;

class ProgramAdminController extends CrudController
{
    public const CATEGORIES = ['Study', 'Mentoring', 'Courses'];

    public const COLORS = ['lime', 'orange', 'navy', 'blue', 'yellow'];

    public const ICONS = [
        'online-learning', 'team', 'idea', 'mindset', 'community', 'partnership', 'video-lesson',
        'email', 'global', 'chat', 'join', 'lightbulb', 'secure', 'network',
    ];

    protected function model(): string
    {
        return Program::class;
    }

    protected function rules(?int $id = null): array
    {
        return [
            'slug' => ['required', 'alpha_dash', 'max:80', Rule::unique('programs')->ignore($id)],
            'title' => ['required', 'string', 'max:120'],
            'category' => ['required', Rule::in(self::CATEGORIES)],
            'color' => ['required', Rule::in(self::COLORS)],
            'icon' => ['required', Rule::in(self::ICONS)],
            'summary' => ['required', 'string', 'max:1000'],
            'schedule' => ['nullable', 'string', 'max:160'],
            'audience' => ['nullable', 'string', 'max:160'],
            'website_label' => ['nullable', 'string', 'max:120'],
            'website_url' => ['nullable', 'url', 'max:255'],
            'coming_soon' => ['boolean'],
            'published' => ['boolean'],
            'sort_order' => ['integer'],
        ];
    }
}
