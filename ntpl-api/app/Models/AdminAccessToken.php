<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AdminAccessToken extends Model
{
    protected $table = 'admin_access_tokens';

    protected $fillable = ['admin_user_id', 'token_hash', 'ip_address', 'user_agent', 'last_used_at', 'expires_at'];

    protected $hidden = ['token_hash'];

    protected $casts = [
        'last_used_at' => 'datetime',
        'expires_at' => 'datetime',
    ];

    public function admin(): BelongsTo
    {
        return $this->belongsTo(AdminUser::class, 'admin_user_id');
    }

    public static function hash(string $plainToken): string
    {
        return hash('sha256', $plainToken);
    }
}
