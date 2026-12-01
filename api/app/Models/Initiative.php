<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Initiative extends Model
{
    protected $fillable = ['slug', 'title', 'by', 'summary', 'when_label', 'link', 'color', 'published', 'sort_order'];

    protected function casts(): array
    {
        return ['published' => 'boolean', 'sort_order' => 'integer'];
    }

    public function scopeVisible(Builder $query): Builder
    {
        return $query->where('published', true)->orderBy('sort_order')->orderBy('id');
    }
}
