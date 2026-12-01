<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\ApiResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Password;

/** Who can sign in to the admin. */
class AdminUserController extends Controller
{
    public function index()
    {
        return ApiResponse::ok(User::where('is_admin', true)->orderBy('name')->get(['id', 'name', 'email', 'created_at']));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190', 'unique:users,email'],
            'password' => ['required', Password::min(10)],
        ]);

        $user = User::create($data);
        $user->forceFill(['is_admin' => true])->save();

        return ApiResponse::ok($user->only(['id', 'name', 'email', 'created_at']), 201);
    }

    public function destroy(Request $request, User $user)
    {
        if ($user->is($request->user())) {
            return ApiResponse::error('You cannot remove your own account.', 422);
        }
        $user->tokens()->delete();
        $user->delete();

        return ApiResponse::ok(null, message: 'Admin removed.');
    }
}
