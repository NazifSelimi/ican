<?php

namespace App\Mail;

use App\Models\Ticket;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/** The "your ticket is confirmed" email a guest gets after signing up. */
class TicketConfirmation extends Mailable
{
    /** @param array{name: string, when: string, where: string} $event */
    public function __construct(public Ticket $ticket, public array $event) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: "Your ticket for the {$this->event['name']}: #{$this->ticket->code}");
    }

    public function content(): Content
    {
        return new Content(view: 'mail.ticket-confirmation');
    }
}
