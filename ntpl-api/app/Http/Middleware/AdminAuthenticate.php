<?php

namespace App\Http\Middleware;

use App\Models\AdminAccessToken;
use Carbon\Carbon;
use Closure;
use Illuminate\Http\Request;

/**
 * Protects admin API routes. Expects "Authorization: Bearer <token>" where the token was
 * issued by POST /admin/login. Tokens are validated against their stored SHA-256 hash,
 * must not be expired, and must belong to an active admin.
 *
 * Bearer tokens are sent explicitly by the admin app (never automatically by the browser
 * like cookies), so these endpoints are not exposed to CSRF.
 */
class AdminAuthenticate
{
    public function handle(Request $request, Closure $next)
    {
        $header = (string) $request->header('Authorization', '');

        if (!preg_match('/^Bearer\s+([A-Fa-f0-9]{64})$/', $header, $m)) {
            return $this->unauthorized('Authentication required.');
        }

        $token = AdminAccessToken::with('admin')
            ->where('token_hash', AdminAccessToken::hash($m[1]))
            ->first();

        if (!$token) {
            return $this->unauthorized('Your session is invalid. Please log in again.');
        }

        if ($token->expires_at->isPast() || !$token->admin || !$token->admin->isActive()) {
            $token->delete();
            return $this->unauthorized('Your session has expired. Please log in again.');
        }

        // Throttle "last used" writes to once a minute.
        if (!$token->last_used_at || $token->last_used_at->lt(Carbon::now()->subMinute())) {
            $token->forceFill(['last_used_at' => Carbon::now()])->save();
        }

        $request->attributes->set('admin', $token->admin);
        $request->attributes->set('admin_token', $token);

        $response = $next($request);
        $response->headers->set('Cache-Control', 'no-store, private');

        return $response;
    }

    private function unauthorized(string $message)
    {
        return response()->json(['status' => false, 'message' => $message], 401)
            ->header('Cache-Control', 'no-store, private');
    }
}
