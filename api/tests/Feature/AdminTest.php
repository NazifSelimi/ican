<?php

namespace Tests\Feature;

use App\Models\ContactMessage;
use App\Models\Program;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AdminTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    private function admin(): User
    {
        $user = User::factory()->create(['password' => 'correct-horse-battery']);
        $user->forceFill(['is_admin' => true])->save();

        return $user;
    }

    public function test_admin_can_sign_in_and_others_cannot(): void
    {
        $admin = $this->admin();
        $normal = User::factory()->create(['password' => 'correct-horse-battery']);

        $this->postJson('/api/v1/auth/login', ['email' => $admin->email, 'password' => 'correct-horse-battery'])
            ->assertOk()->assertJsonStructure(['data' => ['token', 'user' => ['email']]]);
        $this->postJson('/api/v1/auth/login', ['email' => $admin->email, 'password' => 'wrong'])->assertUnprocessable();
        $this->postJson('/api/v1/auth/login', ['email' => $normal->email, 'password' => 'correct-horse-battery'])->assertUnprocessable();
    }

    public function test_admin_routes_need_an_admin(): void
    {
        $this->getJson('/api/v1/admin/tickets')->assertUnauthorized();

        Sanctum::actingAs(User::factory()->create());
        $this->getJson('/api/v1/admin/tickets')->assertForbidden();
    }

    public function test_admin_sees_tickets_checks_in_and_exports(): void
    {
        Sanctum::actingAs($this->admin());
        $ticket = Ticket::create(['event' => 'cultural-night', 'code' => 'IN-1234', 'name' => 'Ana', 'email' => 'ana@example.com']);

        $this->getJson('/api/v1/admin/tickets?search=ana')->assertOk()->assertJsonPath('data.counts.total', 1);
        $this->patchJson("/api/v1/admin/tickets/{$ticket->id}", ['checked_in' => true])->assertOk();
        $this->assertNotNull($ticket->fresh()->checked_in_at);

        $csv = $this->get('/api/v1/admin/tickets/export?event=cultural-night')->assertOk()->streamedContent();
        $this->assertStringContainsString('IN-1234,Ana,ana@example.com', $csv);
    }

    public function test_admin_manages_programs_and_the_site_sees_changes(): void
    {
        Sanctum::actingAs($this->admin());

        $id = $this->postJson('/api/v1/admin/programs', [
            'slug' => 'english-club', 'title' => 'English Club', 'category' => 'Study', 'color' => 'lime',
            'icon' => 'chat', 'summary' => 'Practise speaking English every week.',
        ])->assertCreated()->json('data.id');

        $this->putJson("/api/v1/admin/programs/{$id}", ['published' => false])->assertOk();
        $this->assertNotContains('english-club', collect($this->getJson('/api/v1/content')->json('data.programs'))->pluck('slug'));

        $this->deleteJson("/api/v1/admin/programs/{$id}")->assertOk();
        $this->assertNull(Program::find($id));
    }

    public function test_contact_form_message_reaches_the_admin(): void
    {
        $this->postJson('/api/v1/contact', ['name' => 'Besa', 'email' => 'besa@example.com', 'message' => 'Can we book the room for a workshop?'])
            ->assertCreated();

        Sanctum::actingAs($this->admin());
        $this->getJson('/api/v1/admin/messages')->assertOk()->assertJsonPath('data.0.name', 'Besa');
        $this->getJson('/api/v1/admin/dashboard')->assertJsonPath('data.unread_messages', 1);

        $this->patchJson('/api/v1/admin/messages/'.ContactMessage::first()->id, ['read' => true])->assertOk();
        $this->getJson('/api/v1/admin/dashboard')->assertJsonPath('data.unread_messages', 0);
    }

    public function test_settings_update(): void
    {
        Sanctum::actingAs($this->admin());

        $this->putJson('/api/v1/admin/settings', [
            'contact' => ['address' => 'JNA b.b., Gostivar 1230', 'email' => 'info@ican.mk', 'social' => []],
            'hours' => [['days' => 'Monday – Sunday', 'hours' => '08:00 – 00:00']],
        ])->assertOk();

        $this->getJson('/api/v1/content')
            ->assertJsonPath('data.contact.email', 'info@ican.mk')
            ->assertJsonPath('data.contact.phone', '')
            ->assertJsonPath('data.hours.0.days', 'Monday – Sunday');
    }
}
