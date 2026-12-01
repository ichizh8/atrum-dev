<?php

namespace App\Http\Controllers\Pages;

use App\Http\Controllers\Controller;
use App\Models\ContactUsRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    private const MIN_SECONDS = 3;

    public function store(Request $request)
    {
        // Bots fill the hidden field or post without loading the page. Answer as if it worked and store nothing.
        $age = $this->formAge($request);

        if (! $request->filled('website') && $age !== null) {
            // A person needs a few seconds to fill three fields. Ask to try again instead of dropping it.
            if ($age < self::MIN_SECONDS) {
                throw \Illuminate\Validation\ValidationException::withMessages([
                    'client_name' => 'That was quick. Please press the button once more.',
                ]);
            }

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

    /** Seconds since the form was rendered, or null when the stamp is missing, forged or older than a day. */
    private function formAge(Request $request): ?int
    {
        try {
            $age = time() - (int) decrypt((string) $request->input('t'));
        } catch (\Throwable $e) {
            return null;
        }

        return $age >= 0 && $age <= 86400 ? $age : null;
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
