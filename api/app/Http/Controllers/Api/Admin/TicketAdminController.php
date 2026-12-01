<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Api\TicketController;
use App\Http\Controllers\Controller;
use App\Models\Ticket;
use App\Support\ApiResponse;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

/** Event sign-ups: list, search, check in at the door, delete, download as CSV. */
class TicketAdminController extends Controller
{
    public function index(Request $request)
    {
        $tickets = $this->filtered($request)->latest()->get();

        return ApiResponse::ok([
            'tickets' => $tickets,
            'events' => TicketController::EVENTS,
            'counts' => [
                'total' => $tickets->count(),
                'checked_in' => $tickets->whereNotNull('checked_in_at')->count(),
            ],
        ]);
    }

    /** PATCH { "checked_in": true } marks someone as arrived (false undoes it). */
    public function update(Request $request, Ticket $ticket)
    {
        $data = $request->validate([
            'checked_in' => ['sometimes', 'boolean'],
            'name' => ['sometimes', 'string', 'max:120'],
            'phone' => ['sometimes', 'nullable', 'string', 'max:40'],
        ]);

        if (array_key_exists('checked_in', $data)) {
            $ticket->checked_in_at = $data['checked_in'] ? now() : null;
            unset($data['checked_in']);
        }
        $ticket->fill($data)->save();

        return ApiResponse::ok($ticket);
    }

    public function destroy(Ticket $ticket)
    {
        $ticket->delete();

        return ApiResponse::ok(null, message: 'Ticket deleted.');
    }

    /** Download the list as a spreadsheet (CSV opens in Excel / Google Sheets). */
    public function export(Request $request): StreamedResponse
    {
        $tickets = $this->filtered($request)->oldest()->get();

        return response()->streamDownload(function () use ($tickets) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF"); // so Excel reads letters like ë, ç, ш correctly
            fputcsv($out, ['Code', 'Name', 'Email', 'Phone', 'Culture', 'Attendance', 'Signed up', 'Checked in']);
            foreach ($tickets as $t) {
                fputcsv($out, [
                    $t->code, $t->name, $t->email, $t->phone, $t->culture, $t->attendance,
                    $t->created_at?->format('Y-m-d H:i'), $t->checked_in_at?->format('Y-m-d H:i'),
                ]);
            }
            fclose($out);
        }, 'tickets-'.($request->query('event', 'all')).'-'.now()->format('Y-m-d').'.csv', [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    private function filtered(Request $request): Builder
    {
        return Ticket::query()
            ->when($request->query('event'), fn ($q, $event) => $q->where('event', $event))
            ->when($request->query('search'), function ($q, $search) {
                $q->where(fn ($q) => $q
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('code', 'like', "%{$search}%"));
            });
    }
}
