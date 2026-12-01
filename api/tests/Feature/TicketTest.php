<?php

namespace Tests\Feature;

use App\Mail\TicketConfirmation;
use App\Models\Ticket;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class TicketTest extends TestCase
{
    use RefreshDatabase;

    private array $form = [
        'event' => 'cultural-night',
        'name' => 'Arta',
        'email' => 'Arta@Example.com',
        'phone' => '+389 70 123 456',
        'culture' => 'Albanian',
        'attendance' => 'Coming with friends',
    ];

    public function test_signing_up_creates_a_ticket_and_emails_it(): void
    {
        Mail::fake();

        $res = $this->postJson('/api/v1/tickets', $this->form)->assertCreated();

        $code = $res->json('data.code');
        $this->assertMatchesRegularExpression('/^IN-\d{4,5}$/', $code);
        $this->assertDatabaseHas('tickets', ['code' => $code, 'email' => 'arta@example.com']);
        Mail::assertSent(TicketConfirmation::class, fn ($mail) => $mail->hasTo('arta@example.com'));
    }

    public function test_signing_up_again_with_the_same_email_keeps_the_code(): void
    {
        Mail::fake();
        $first = $this->postJson('/api/v1/tickets', $this->form)->json('data.code');

        $res = $this->postJson('/api/v1/tickets', ['name' => 'Arta B.'] + $this->form)->assertOk();

        $this->assertSame($first, $res->json('data.code'));
        $this->assertTrue($res->json('data.updated'));
        $this->assertSame(1, Ticket::count());
        $this->assertSame('Arta B.', Ticket::first()->name);
    }

    public function test_email_is_required_and_event_must_exist(): void
    {
        $this->postJson('/api/v1/tickets', ['email' => ''] + $this->form)->assertUnprocessable()->assertJsonValidationErrors('email');
        $this->postJson('/api/v1/tickets', ['event' => 'nope'] + $this->form)->assertUnprocessable()->assertJsonValidationErrors('event');
    }

    public function test_a_mail_failure_does_not_lose_the_sign_up(): void
    {
        Mail::shouldReceive('to')->andThrow(new \RuntimeException('SMTP down'));

        $this->postJson('/api/v1/tickets', $this->form)->assertCreated();
        $this->assertSame(1, Ticket::count());
    }
}
