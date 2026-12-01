<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\ApiResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;

/**
 * Admin sign-in. The admin app sends email + password and gets back a token,
 * which it then sends as "Authorization: Bearer <token>" on every request.
 */
class AuthController extends Controller
{
    public function login(Request $request)
    {
        $data = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::where('email', $data['email'])->first();

        // Same message for "no such user" and "wrong password", so nobody can guess emails.
        if (! $user || ! $user->is_admin || ! Hash::check($data['password'], $user->password)) {
            return ApiResponse::error('Wrong email or password.', 422);
        }

        $token = $user->createToken('admin', ['*'], now()->addDays(30))->plainTextToken;

        return ApiResponse::ok(['token' => $token, 'user' => $this->userData($user)]);
    }

    public function me(Request $request)
    {
        return ApiResponse::ok($this->userData($request->user()));
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return ApiResponse::ok(null, message: 'Signed out.');
    }

    public function changePassword(Request $request)
    {
        $data = $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'confirmed', Password::min(10)],
        ]);

        $user = $request->user();
        $user->update(['password' => $data['password']]);
        // Sign out every other device that used the old password.
        $user->tokens()->where('id', '!=', $user->currentAccessToken()->id)->delete();

        return ApiResponse::ok(null, message: 'Password changed.');
    }

    private function userData(User $user): array
    {
        return ['id' => $user->id, 'name' => $user->name, 'email' => $user->email];
    }
}
