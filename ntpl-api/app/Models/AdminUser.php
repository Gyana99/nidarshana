<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AdminUser extends Model
{
    public const STATUS_ACTIVE = 1;
    public const STATUS_INACTIVE = 0;

    protected $table = 'admin_users';

    protected $fillable = ['name', 'username', 'email', 'phone', 'password', 'status'];

    /** Never serialise the password hash. */
    protected $hidden = ['password'];

    protected $casts = [
        'status' => 'integer',
        'last_login_at' => 'datetime',
    ];

    public function tokens(): HasMany
    {
        return $this->hasMany(AdminAccessToken::class, 'admin_user_id');
    }

    public function isActive(): bool
    {
        return $this->status === self::STATUS_ACTIVE;
    }

    /** Safe public representation used by login/profile responses. */
    public function toProfile(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'username' => $this->username,
            'email' => $this->email,
            'phone' => $this->phone,
            'last_login_at' => $this->last_login_at ? $this->last_login_at->toIso8601String() : null,
        ];
    }
}
