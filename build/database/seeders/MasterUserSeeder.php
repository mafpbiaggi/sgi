<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class MasterUserSeeder extends Seeder
{
    /**
     * Seed the application's default user.
     */
    public function run(): void
    {
        User::firstOrCreate([
            'name' => 'master',
            'email' => 'master@master',
            'password' => 'master',
            'email_verified_at' => null,
            'remember_token' => null,
            'is_master' => true,
        ]);
    }
}
