<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Program extends Model
{
    protected $fillable = [
        'slug', 'title', 'category', 'color', 'icon', 'summary', 'schedule', 'audience',
        'website_label', 'website_url', 'coming_soon', 'published', 'sort_order',
    ];

    protected function casts(): array
    {
        return ['coming_soon' => 'boolean', 'published' => 'boolean', 'sort_order' => 'integer'];
    }

    /** Program::visible() → only published ones, in the chosen order. */
    public function scopeVisible(Builder $query): Builder
    {
        return $query->where('published', true)->orderBy('sort_order')->orderBy('id');
    }
}
