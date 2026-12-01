<?php

use App\Http\Controllers\Api\Admin\AdminUserController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\FaqAdminController;
use App\Http\Controllers\Api\Admin\InitiativeAdminController;
use App\Http\Controllers\Api\Admin\MessageAdminController;
use App\Http\Controllers\Api\Admin\ProgramAdminController;
use App\Http\Controllers\Api\Admin\SettingsAdminController;
use App\Http\Controllers\Api\Admin\TicketAdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\TicketController;
use Illuminate\Support\Facades\Route;

/*
 * iCan API — every URL starts with /api/v1.
 *
 *   Public  : content for the website, ticket sign-ups, contact form
 *   Admin   : everything under /admin, needs a signed-in admin
 */
Route::prefix('v1')->group(function () {

    // ---------- Public ----------
    Route::get('content', ContentController::class);
    Route::post('tickets', [TicketController::class, 'store'])->middleware('throttle:10,1'); // spam guard
    Route::post('contact', [ContactController::class, 'store'])->middleware('throttle:5,1');

    // ---------- Sign in ----------
    Route::post('auth/login', [AuthController::class, 'login'])->middleware('throttle:10,1'); // password-guessing guard

    // ---------- Admin ----------
    Route::middleware(['auth:sanctum', 'admin'])->group(function () {
        Route::get('auth/me', [AuthController::class, 'me']);
        Route::post('auth/logout', [AuthController::class, 'logout']);
        Route::put('auth/password', [AuthController::class, 'changePassword'])->middleware('throttle:5,1');

        Route::prefix('admin')->group(function () {
            Route::get('dashboard', DashboardController::class);

            Route::get('tickets/export', [TicketAdminController::class, 'export']);
            Route::apiResource('tickets', TicketAdminController::class)->only(['index', 'update', 'destroy']);

            Route::apiResource('messages', MessageAdminController::class)->only(['index', 'update', 'destroy']);

            // programs, initiatives, faqs: list, create, update, delete + save order
            foreach ([
                'programs' => ProgramAdminController::class,
                'initiatives' => InitiativeAdminController::class,
                'faqs' => FaqAdminController::class,
            ] as $name => $controller) {
                Route::put("{$name}/order", [$controller, 'reorder']);
                Route::get($name, [$controller, 'index']);
                Route::post($name, [$controller, 'store']);
                Route::put("{$name}/{id}", [$controller, 'update'])->whereNumber('id');
                Route::delete("{$name}/{id}", [$controller, 'destroy'])->whereNumber('id');
            }

            Route::get('settings', [SettingsAdminController::class, 'show']);
            Route::put('settings', [SettingsAdminController::class, 'update']);

            Route::apiResource('users', AdminUserController::class)->only(['index', 'store', 'destroy']);
        });
    });
});
