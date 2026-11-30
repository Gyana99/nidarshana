<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * The public Contact Us form also collects "Service Interested In" and "Project Location".
 * Store them in their own columns instead of folding them into the message text.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('contact_us', function (Blueprint $table) {
            $table->string('service', 150)->nullable()->after('email');
            $table->string('location', 150)->nullable()->after('service');
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::table('contact_us', function (Blueprint $table) {
            $table->dropIndex(['created_at']);
            $table->dropColumn(['service', 'location']);
        });
    }
};
