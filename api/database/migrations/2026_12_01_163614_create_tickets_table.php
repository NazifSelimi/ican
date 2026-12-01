<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/*
 * Free event tickets (sign-ups), e.g. for the Intercultural Night.
 * One person = one ticket per event: the email is unique per event, so signing
 * up again with the same email updates the ticket and keeps its code.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();
            $table->string('event', 60)->index();       // e.g. "cultural-night"
            $table->string('code', 20)->unique();       // e.g. "IN-4821", shown to the guest
            $table->string('name', 120);
            $table->string('email', 190);
            $table->string('phone', 40)->nullable();
            $table->string('culture', 80)->nullable();
            $table->string('attendance', 60)->nullable();
            $table->timestamp('checked_in_at')->nullable(); // set at the door
            $table->timestamps();

            $table->unique(['event', 'email']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
