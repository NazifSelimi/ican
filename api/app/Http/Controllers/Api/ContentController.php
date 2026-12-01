<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Models\Initiative;
use App\Models\Program;
use App\Models\Setting;
use App\Support\ApiResponse;

/**
 * GET /api/v1/content — everything the public website can edit, in one request.
 * The website still has its own built-in copy, so it works even if this fails.
 */
class ContentController extends Controller
{
    public function __invoke()
    {
        return ApiResponse::ok([
            'programs' => Program::visible()->get(),
            'initiatives' => Initiative::visible()->get(),
            'faqs' => Faq::visible()->get(['id', 'question', 'answer']),
            'contact' => Setting::get('contact'),
            'hours' => Setting::get('hours'),
        ]);
    }
}
