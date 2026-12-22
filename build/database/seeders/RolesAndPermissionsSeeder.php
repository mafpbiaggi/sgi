<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RolesAndPermissionsSeeder extends Seeder
{
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        $defaultPermissions = [
            'users.index',
            'users.create',
            'users.store',
            'users.edit',
            'users.update',
            'users.destroy',
            'roles.index',
            'roles.create',
            'roles.store',
            'roles.edit',
            'roles.update',
            'roles.destroy',
            'permissions.index',
            'permissions.create',
            'permissions.store',
            'permissions.edit',
            'permissions.update',
            'permissions.destroy',
            'visitors.index',
            'visitors.create',
            'visitors.store',
            'visitors.show',
            'visitors.edit',
            'visitors.update',
            'visitors.destroy',
            'visitors_report.index',
            'visitors_report.generate',
            'members.index',
            'members.create',
            'members.store',
            'members.show',
            'members.edit',
            'members.update',
            'members.destroy',
            'members_report.index',
            'members_report.generate',
        ];

        foreach ($defaultPermissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        $admin = Role::firstOrCreate(['name' => 'admin']);
        $admin = $admin->givePermissionTo(Permission::all());
    }
}
