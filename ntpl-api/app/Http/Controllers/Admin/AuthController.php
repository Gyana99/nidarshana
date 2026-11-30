<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminAccessToken;
use App\Models\AdminUser;
use Carbon\Carbon;
use Illuminate\Cache\RateLimiter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    /** Hash of a random string: verifying against it keeps response time constant for unknown users. */
    private const DUMMY_HASH = '$2y$10$NHZc4Jvj.bcVBPuDnrgZCe6wqH4Dk5waDjt5aALHNeuz0s/I4JbX2';

    private const INVALID = 'Invalid User ID or password.';

    /** POST /admin/login */
    public function login(Request $request)
    {
        $username = trim((string) $request->input('username', ''));
        $password = (string) $request->input('password', '');

        $errors = [];
        if ($username === '') {
            $errors['username'] = ['User ID is required.'];
        }
        if ($password === '') {
            $errors['password'] = ['Password is required.'];
        }
        if ($errors) {
            return response()->json(['status' => false, 'message' => 'Please enter your User ID and password.', 'errors' => $errors], 422);
        }

        $limiter = new RateLimiter(app('cache')->store());
        $ip = (string) $request->ip();
        $userKey = 'admin-login:' . sha1(Str::lower($username) . '|' . $ip);
        $ipKey = 'admin-login-ip:' . sha1($ip);
        $max = (int) config('admin.login_max_attempts', 5);
        $decay = (int) config('admin.login_decay_minutes', 15) * 60;

        if ($limiter->tooManyAttempts($userKey, $max) || $limiter->tooManyAttempts($ipKey, $max * 4)) {
            $seconds = max($limiter->availableIn($userKey), $limiter->availableIn($ipKey));
            return response()->json([
                'status' => false,
                'message' => 'Too many failed login attempts. Please try again in ' . max(1, (int) ceil($seconds / 60)) . ' minute(s).',
                'retry_after' => $seconds,
            ], 429)->header('Retry-After', (string) $seconds);
        }

        $admin = strlen($username) <= 100 && strlen($password) <= 255
            ? AdminUser::where('username', $username)->first()
            : null;

        $valid = $admin
            ? Hash::check($password, $admin->password)
            : (Hash::check($password, self::DUMMY_HASH) && false);

        if (!$valid) {
            $limiter->hit($userKey, $decay);
            $limiter->hit($ipKey, $decay);
            Log::warning('Admin login failed', ['username' => Str::limit($username, 100), 'ip' => $ip]);
            return response()->json(['status' => false, 'message' => self::INVALID], 401);
        }

        if (!$admin->isActive()) {
            return response()->json(['status' => false, 'message' => 'This admin account is inactive. Please contact the administrator.'], 403);
        }

        $limiter->clear($userKey);

        if (Hash::needsRehash($admin->password)) {
            $admin->password = Hash::make($password);
        }
        $admin->last_login_at = Carbon::now();
        $admin->save();

        // House-keeping: drop this admin's expired tokens.
        $admin->tokens()->where('expires_at', '<', Carbon::now())->delete();

        $plain = bin2hex(random_bytes(32));
        $expiresAt = Carbon::now()->addMinutes((int) config('admin.token_ttl_minutes', 480));

        $admin->tokens()->create([
            'token_hash' => AdminAccessToken::hash($plain),
            'ip_address' => $ip,
            'user_agent' => Str::limit((string) $request->userAgent(), 250, ''),
            'last_used_at' => Carbon::now(),
            'expires_at' => $expiresAt,
        ]);

        Log::info('Admin login', ['admin_id' => $admin->id, 'ip' => $ip]);

        return response()->json([
            'status' => true,
            'message' => 'Login successful.',
            'data' => [
                'token' => $plain,
                'token_type' => 'Bearer',
                'expires_at' => $expiresAt->toIso8601String(),
                'admin' => $admin->toProfile(),
            ],
        ])->header('Cache-Control', 'no-store, private');
    }

    /** POST /admin/logout — revokes the current token. */
    public function logout(Request $request)
    {
        $token = $request->attributes->get('admin_token');
        if ($token) {
            $token->delete();
        }

        return response()->json(['status' => true, 'message' => 'Logged out successfully.']);
    }

    /** GET /admin/profile */
    public function profile(Request $request)
    {
        /** @var AdminUser $admin */
        $admin = $request->attributes->get('admin');

        return response()->json(['status' => true, 'data' => $admin->toProfile()]);
    }
}
