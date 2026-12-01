<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// The cards on the /programs page.
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('programs', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 80)->unique();
            $table->string('title', 120);
            $table->string('category', 40);           // Study | Mentoring | Courses
            $table->string('color', 20)->default('blue'); // brand colour
            $table->string('icon', 40)->default('online-learning');
            $table->text('summary');
            $table->string('schedule', 160)->nullable();
            $table->string('audience', 160)->nullable();
            $table->string('website_label', 120)->nullable();
            $table->string('website_url', 255)->nullable();
            $table->boolean('coming_soon')->default(false);
            $table->boolean('published')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('programs');
    }
};
