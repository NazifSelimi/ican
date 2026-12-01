<?php

namespace App\Support;

use Illuminate\Http\JsonResponse;

/**
 * Every API answer has the same shape (taken from the Tessa API):
 *   success → { "success": true,  "data": ... }
 *   error   → { "success": false, "message": "...", "errors": ... }
 */
final class ApiResponse
{
    public static function ok(mixed $data = null, int $status = 200, ?string $message = null): JsonResponse
    {
        $payload = ['success' => true, 'data' => $data];
        if ($message !== null) {
            $payload['message'] = $message;
        }

        return response()->json($payload, $status);
    }

    public static function error(string $message, int $status = 400, mixed $details = null): JsonResponse
    {
        return response()->json(['success' => false, 'message' => $message, 'errors' => $details], $status);
    }
}
