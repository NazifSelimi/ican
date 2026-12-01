<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\ApiResponse;
use Illuminate\Http\Request;

/** Contact details and opening hours shown in the footer and on the Contact page. */
class SettingsAdminController extends Controller
{
    public function show()
    {
        return ApiResponse::ok([
            'contact' => Setting::get('contact'),
            'hours' => Setting::get('hours'),
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->validate([
            'contact' => ['required', 'array'],
            'contact.address' => ['required', 'string', 'max:200'],
            'contact.mapUrl' => ['nullable', 'url', 'max:255'],
            'contact.email' => ['nullable', 'email', 'max:190'],
            'contact.phone' => ['nullable', 'string', 'max:40'],
            'contact.social' => ['array'],
            'contact.social.*.label' => ['required', 'string', 'max:40'],
            'contact.social.*.href' => ['required', 'url', 'max:255'],
            'hours' => ['required', 'array', 'min:1'],
            'hours.*.days' => ['required', 'string', 'max:60'],
            'hours.*.hours' => ['required', 'string', 'max:60'],
        ]);

        // Empty email/phone are stored as "" so the website simply hides them.
        $data['contact']['email'] ??= '';
        $data['contact']['phone'] ??= '';
        $data['contact']['mapUrl'] ??= '';
        $data['contact']['social'] ??= [];

        Setting::put('contact', $data['contact']);
        Setting::put('hours', $data['hours']);

        return $this->show();
    }
}
