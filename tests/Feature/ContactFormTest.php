<?php

use App\Models\ContactUsRequest;
use Illuminate\Support\Facades\Mail;

beforeEach(function () {
    config(['services.contact.notify_to' => 'team@example.test', 'mail.default' => 'array']);
});

function contactPayload(array $extra = [], int $secondsAgo = 10): array
{
    return $extra + [
        'client_name' => 'Sample Person',
        'client_email' => 'sample@example.test',
        'client_message' => 'fix the contact form',
        't' => encrypt(time() - $secondsAgo),
    ];
}

test('a person gets through and the notice can be answered with Reply', function () {
    $this->postJson('/contact', contactPayload())->assertOk();

    expect(ContactUsRequest::count())->toBe(1);
    $sent = app('mailer')->getSymfonyTransport()->messages();
    expect($sent)->toHaveCount(1);
    expect($sent[0]->getOriginalMessage()->getReplyTo()[0]->getAddress())->toBe('sample@example.test');
});

test('a filled hidden field is dropped quietly', function () {
    $this->postJson('/contact', contactPayload(['website' => 'http://spam.test']))->assertOk();
    expect(ContactUsRequest::count())->toBe(0);
});

test('a post without the page stamp is dropped quietly', function () {
    $this->postJson('/contact', contactPayload(['t' => 'forged']))->assertOk();
    $this->postJson('/contact', array_diff_key(contactPayload(), ['t' => 1]))->assertOk();
    expect(ContactUsRequest::count())->toBe(0);
});

test('a submit faster than a person is asked to try again', function () {
    $this->postJson('/contact', contactPayload([], 1))->assertStatus(422);
    expect(ContactUsRequest::count())->toBe(0);
});
