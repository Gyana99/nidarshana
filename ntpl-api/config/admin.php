<?php

/*
|--------------------------------------------------------------------------
| Admin panel & contact form settings
|--------------------------------------------------------------------------
| All values are environment driven (see .env.example).
*/

return [
    // Lifetime of an admin access token (bearer) in minutes.
    'token_ttl_minutes' => (int) env('ADMIN_TOKEN_TTL_MINUTES', 480),

    // Login rate limiting: max failed attempts per (User ID + IP) within the decay window.
    'login_max_attempts' => (int) env('ADMIN_LOGIN_MAX_ATTEMPTS', 5),
    'login_decay_minutes' => (int) env('ADMIN_LOGIN_DECAY_MINUTES', 15),

    // Public contact form: max submissions per IP within the window.
    'contact_max_attempts' => (int) env('CONTACT_RATE_LIMIT', 5),
    'contact_window_minutes' => (int) env('CONTACT_RATE_WINDOW_MINUTES', 10),

    // Identical enquiries (same email + phone + message) inside this window are not stored twice.
    'contact_duplicate_minutes' => (int) env('CONTACT_DUPLICATE_WINDOW_MINUTES', 10),

    // Comma separated list of allowed browser origins for CORS, or "*".
    'cors_allowed_origins' => env('CORS_ALLOWED_ORIGINS', '*'),

    // AES-128 key shared with the Angular site for the encrypted contact payload.
    'contact_payload_key' => env('CONTACT_PAYLOAD_KEY', 'NidarshanTech012'),
];
