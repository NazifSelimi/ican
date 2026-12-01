<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Faq;
use App\Models\Initiative;
use App\Models\Program;
use App\Models\Ticket;
use App\Support\ApiResponse;

/** The numbers on the admin home screen. */
class DashboardController extends Controller
{
    public function __invoke()
    {
        return ApiResponse::ok([
            'tickets' => Ticket::count(),
            'tickets_today' => Ticket::where('created_at', '>=', today())->count(),
            'unread_messages' => ContactMessage::whereNull('read_at')->count(),
            'programs' => Program::count(),
            'initiatives' => Initiative::count(),
            'faqs' => Faq::count(),
            'latest_tickets' => Ticket::latest()->take(5)->get(['id', 'code', 'name', 'event', 'created_at']),
        ]);
    }
}
