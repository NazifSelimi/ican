<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\TicketConfirmation;
use App\Models\Ticket;
use App\Support\ApiResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;

/**
 * POST /api/v1/tickets — someone claims a free ticket.
 * Signing up again with the same email updates the ticket and keeps its code.
 */
class TicketController extends Controller
{
    /** Events that currently accept sign-ups. Add new ones here. */
    public const EVENTS = [
        'cultural-night' => [
            'name' => 'Intercultural Night',
            'when' => 'Saturday, 5 December 2026 · 18:00',
            'where' => 'iCan, Gostivar (JNA b.b.)',
        ],
    ];

    public function store(Request $request)
    {
        $data = $request->validate([
            'event' => ['required', Rule::in(array_keys(self::EVENTS))],
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190'],
            'phone' => ['nullable', 'string', 'max:40'],
            'culture' => ['nullable', 'string', 'max:80'],
            'attendance' => ['nullable', 'string', 'max:60'],
        ]);
        $data['email'] = strtolower(trim($data['email']));

        $ticket = Ticket::firstOrNew(['event' => $data['event'], 'email' => $data['email']]);
        $isNew = ! $ticket->exists;
        $ticket->fill($data);
        $ticket->code ??= Ticket::newCode();
        $ticket->save();

        // The ticket is saved either way; a mail problem must not lose the sign-up.
        try {
            Mail::to($ticket->email)->send(new TicketConfirmation($ticket, self::EVENTS[$ticket->event]));
        } catch (\Throwable $e) {
            Log::warning('Ticket email failed', ['ticket' => $ticket->code, 'error' => $e->getMessage()]);
        }

        return ApiResponse::ok(
            ['code' => $ticket->code, 'name' => $ticket->name, 'updated' => ! $isNew],
            $isNew ? 201 : 200,
        );
    }
}
