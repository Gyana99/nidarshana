<?php

namespace App\Http\Middleware;

use Closure;

class DecryptRequestMiddleware
{
    public function handle($request, Closure $next)
    {
        $encryptedData = $request->input('data');

        if (!$encryptedData || !is_string($encryptedData)) {
            return response()->json([
                'status' => false,
                'message' => 'Encrypted data missing'
            ], 400);
        }

        $decrypted = openssl_decrypt(
            base64_decode($encryptedData),
            'AES-128-ECB',
            config('admin.contact_payload_key'),
            OPENSSL_RAW_DATA
        );

        $data = $decrypted === false ? null : json_decode($decrypted, true);

        if (!is_array($data)) {
            return response()->json([
                'status' => false,
                'message' => 'Invalid request payload'
            ], 400);
        }

        $request->merge([
            'decrypted_data' => $data
        ]);

        return $next($request);
    }
}
