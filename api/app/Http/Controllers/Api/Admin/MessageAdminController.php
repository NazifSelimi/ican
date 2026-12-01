<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Support\ApiResponse;
use Illuminate\Http\Request;

/** Messages from the Contact page. */
class MessageAdminController extends Controller
{
    public function index()
    {
        return ApiResponse::ok(ContactMessage::latest()->get());
    }

    /** PATCH { "read": true|false } */
    public function update(Request $request, ContactMessage $message)
    {
        $read = $request->validate(['read' => ['required', 'boolean']])['read'];
        $message->update(['read_at' => $read ? now() : null]);

        return ApiResponse::ok($message);
    }

    public function destroy(ContactMessage $message)
    {
        $message->delete();

        return ApiResponse::ok(null, message: 'Message deleted.');
    }
}
