<?php

namespace App\Http\Controllers;

use App\Models\ContactUs;
use Illuminate\Cache\RateLimiter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use Throwable;

/**
 * Public Contact Us form (POST /contact-us, AES-encrypted payload via the "decrypt" middleware).
 *
 * Protection: server-side validation, honeypot, per-IP rate limiting and duplicate suppression.
 * Data is stored through Eloquent (parameterised queries => no SQL injection) and is only ever
 * rendered by the admin app with output escaping (no XSS).
 */
class ContactUsController extends Controller
{
    private const SUCCESS = 'Thank you — your enquiry has been received.';

    public function submit(Request $request)
    {
        $payload = $request->input('decrypted_data');

        // Honeypot: real visitors never fill the hidden "website" field. Pretend success.
        if (!empty($payload['website'])) {
            return $this->ok();
        }

        $limiter = new RateLimiter(app('cache')->store());
        $rateKey = 'contact-submit:' . sha1((string) $request->ip());
        $maxAttempts = (int) config('admin.contact_max_attempts', 5);

        if ($limiter->tooManyAttempts($rateKey, $maxAttempts)) {
            return response()->json([
                'status' => false,
                'message' => 'Too many enquiries were sent from your network. Please try again in a few minutes.',
            ], 429)->header('Retry-After', (string) $limiter->availableIn($rateKey));
        }

        $input = [
            'full_name' => $this->clean($payload['full_name'] ?? '', true),
            'mobile_no' => preg_replace('/\D/', '', (string) ($payload['mobile_no'] ?? '')),
            'email' => strtolower($this->clean($payload['email'] ?? '', true)),
            'service' => $this->clean($payload['service'] ?? '', true) ?: null,
            'location' => $this->clean($payload['location'] ?? '', true) ?: null,
            'message' => $this->clean($payload['message'] ?? '', false),
        ];

        $validator = Validator::make($input, [
            'full_name' => 'required|string|min:2|max:150',
            'mobile_no' => 'required|digits_between:10,15',
            'email'     => 'required|email:rfc|max:150',
            'service'   => 'nullable|string|max:150',
            'location'  => 'nullable|string|max:150',
            'message'   => 'required|string|min:10|max:1000',
        ], [
            'mobile_no.digits_between' => 'The phone number must be 10 to 15 digits.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ], 422);
        }

        // Accidental double submits / retries: store an identical enquiry only once.
        $dupKey = 'contact-dup:' . sha1($input['email'] . '|' . $input['mobile_no'] . '|' . $input['message']);
        if (Cache::has($dupKey)) {
            return $this->ok();
        }

        try {
            ContactUs::create($input);
        } catch (Throwable $e) {
            Log::error('Contact enquiry could not be saved', ['error' => $e->getMessage()]);
            return response()->json([
                'status' => false,
                'message' => 'Your enquiry could not be saved right now. Please try again shortly.',
            ], 500);
        }

        $limiter->hit($rateKey, (int) config('admin.contact_window_minutes', 10) * 60);
        Cache::put($dupKey, true, (int) config('admin.contact_duplicate_minutes', 10) * 60);

        return $this->ok();
    }

    private function ok()
    {
        return response()->json(['status' => true, 'message' => self::SUCCESS], 201);
    }

    /** Trim and strip control characters; single-line fields also collapse whitespace. */
    private function clean($value, bool $singleLine): string
    {
        if (!is_scalar($value)) {
            return '';
        }
        $value = (string) $value;
        $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
        if ($singleLine) {
            $value = preg_replace('/\s+/u', ' ', $value) ?? '';
        } else {
            $value = str_replace("\r\n", "\n", $value);
        }
        return trim($value);
    }
}
