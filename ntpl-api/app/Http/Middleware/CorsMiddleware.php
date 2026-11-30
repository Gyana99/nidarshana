<?php

namespace App\Http\Middleware;

use Closure;

/**
 * CORS headers. Allowed origins come from CORS_ALLOWED_ORIGINS (comma separated, or "*").
 */
class CorsMiddleware
{
    public function handle($request, Closure $next)
    {
        $headers = $this->headers($request->headers->get('Origin'));

        if ($request->getMethod() === 'OPTIONS') {
            $response = response('', 200);
        } else {
            $response = $next($request);
        }

        foreach ($headers as $name => $value) {
            $response->headers->set($name, $value);
        }

        return $response;
    }

    private function headers(?string $origin): array
    {
        $allowed = array_filter(array_map('trim', explode(',', (string) config('admin.cors_allowed_origins', '*'))));

        $headers = [
            'Access-Control-Allow-Methods' => 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers' => 'Origin, Content-Type, Accept, Authorization',
        ];

        if (empty($allowed) || in_array('*', $allowed, true)) {
            $headers['Access-Control-Allow-Origin'] = '*';
        } elseif ($origin && in_array($origin, $allowed, true)) {
            $headers['Access-Control-Allow-Origin'] = $origin;
            $headers['Vary'] = 'Origin';
        }

        return $headers;
    }
}
