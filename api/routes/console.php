<?php

use App\Models\User;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;

/*
 * php artisan ican:admin
 * Creates the first admin account (or resets an admin's password).
 * The password is typed in the terminal and never shown or saved in plain text.
 */
Artisan::command('ican:admin', function () {
    $email = strtolower(trim($this->ask('Admin email')));
    $user = User::where('email', $email)->first();
    $name = $user?->name ?? $this->ask('Name');
    $password = $this->secret('Password (at least 10 characters)');

    $validator = Validator::make(
        ['email' => $email, 'password' => $password],
        ['email' => ['required', 'email'], 'password' => ['required', Password::min(10)]],
    );
    if ($validator->fails()) {
        $this->error($validator->errors()->first());

        return 1;
    }

    $user ??= new User(['email' => $email]);
    $user->forceFill(['name' => $name, 'password' => $password, 'is_admin' => true])->save();
    $this->info("Admin ready: {$email}. Sign in at /admin.");

    return 0;
})->purpose('Create an iCan admin or reset an admin password');
