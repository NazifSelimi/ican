<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    protected $fillable = ['event', 'code', 'name', 'email', 'phone', 'culture', 'attendance', 'checked_in_at'];

    protected function casts(): array
    {
        return ['checked_in_at' => 'datetime'];
    }

    /** A short, unique, easy-to-read code like "IN-4821". */
    public static function newCode(string $prefix = 'IN'): string
    {
        do {
            $code = $prefix.'-'.random_int(1000, 99999);
        } while (static::where('code', $code)->exists());

        return $code;
    }
}
