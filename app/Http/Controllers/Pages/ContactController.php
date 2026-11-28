<?php

namespace App\Http\Controllers\Pages;

use App\Http\Controllers\Controller;
use App\Models\ContactUsRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        // Bots fill the hidden field. Answer as if it worked and store nothing.
        if (! $request->filled('website')) {
            $data = $request->validate([
                'client_name' => 'required|string|min:2|max:255',
                'client_email' => 'required|email|max:255',
                'client_message' => 'nullable|string|max:3000',
            ], [
                'client_name.required' => 'Please tell us your name.',
                'client_name.min' => 'Please tell us your name.',
                'client_email.required' => 'Please add your email so we can write back.',
                'client_email.email' => 'That email does not look right.',
            ]);

            $contact = ContactUsRequest::create($data + ['client_phone' => '']);

            $this->notify($contact);
        }

        return $request->expectsJson()
            ? response()->json(['ok' => true])
            : redirect()->to('/#book')->with('contact_sent', true);
    }

    private function notify(ContactUsRequest $contact): void
    {
        $to = config('services.contact.notify_to');

        if (! $to) {
            return;
        }

        try {
            $body = "Name: {$contact->client_name}\nEmail: {$contact->client_email}\n\n".($contact->client_message ?: '(no message)');

            Mail::raw($body, function ($mail) use ($to, $contact) {
                $mail->to($to)
                    ->replyTo($contact->client_email, $contact->client_name)
                    ->subject('atrum.dev: call request from '.$contact->client_name);
            });
        } catch (\Throwable $e) {
            // The request is already stored. A mail failure must not break the form.
            Log::warning('Contact notification failed: '.$e->getMessage());
        }
    }
}
