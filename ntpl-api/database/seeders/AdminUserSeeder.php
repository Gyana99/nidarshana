<?php

namespace Database\Seeders;

use App\Models\AdminUser;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use RuntimeException;

/**
 * Creates the default administrator. Safe to run repeatedly: the account is looked up by
 * username and only created when missing (an existing password is never overwritten).
 *
 * Details are configurable through ADMIN_SEED_* variables in .env.
 */
class AdminUserSeeder extends Seeder
{
    private const DEV_PASSWORD = 'Admin@123';

    public function run(): void
    {
        $username = env('ADMIN_SEED_USERNAME', 'admin');
        $password = (string) env('ADMIN_SEED_PASSWORD', self::DEV_PASSWORD);

        if (app()->environment('production') && $password === self::DEV_PASSWORD) {
            throw new RuntimeException('Refusing to seed the development admin password in production. Set ADMIN_SEED_PASSWORD in .env.');
        }

        $admin = AdminUser::where('username', $username)->first();

        if ($admin) {
            $this->say("info", "Admin user '{$username}' already exists - skipped.");
            return;
        }

        AdminUser::create([
            'name' => env('ADMIN_SEED_NAME', 'Administrator'),
            'username' => $username,
            'email' => env('ADMIN_SEED_EMAIL', 'admin@example.com'),
            'phone' => env('ADMIN_SEED_PHONE', '9999999999'),
            'password' => Hash::make($password),
            'status' => AdminUser::STATUS_ACTIVE,
        ]);

        $this->say("info", "Admin user '{$username}' created.");

        if ($password === self::DEV_PASSWORD) {
            $this->say("warn", 'The default development password is in use. Change it before deploying to production.');
        }
    }

    /** Console output when run through artisan (no-op otherwise). */
    private function say(string $level, string $message): void
    {
        if ($this->command) {
            $this->command->{$level}($message);
        }
    }
}
