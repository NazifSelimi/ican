<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Youth-led initiatives, shown on /initiatives and in the menu.
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('initiatives', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 80)->unique();
            $table->string('title', 120);
            $table->string('by', 160)->nullable();     // who runs it
            $table->text('summary');
            $table->string('when_label', 160)->nullable(); // e.g. "Saturday, 5 December 2026 · 18:00"
            $table->string('link', 255)->nullable();   // page with the details, e.g. /cultural-night
            $table->string('color', 20)->default('blue');
            $table->boolean('published')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('initiatives');
    }
};
