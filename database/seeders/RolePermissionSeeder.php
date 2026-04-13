<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use App\Models\User;

class RolePermissionSeeder extends Seeder
{
    public function run()
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        Permission::create(['name' => 'create teams']);
        Permission::create(['name' => 'manage snippets']);
        Permission::create(['name' => 'view analytics']);
        Permission::create(['name' => 'manage platform']);

        $adminRole = Role::create(['name' => 'admin']);
        $userRole = Role::create(['name' => 'user']);

        $adminRole->givePermissionTo(Permission::all());
        $userRole->givePermissionTo(['create teams', 'manage snippets', 'view analytics']);

        $admin = User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@collab.com',
            'password' => bcrypt('password'),
        ]);
        $admin->assignRole('admin');

        $user = User::factory()->create([
            'name' => 'Clifford Torres',
            'email' => 'user-1@collab.com',
            'password' => bcrypt('password'),
        ]);
        $user->assignRole('user');


        $user = User::factory()->create([
            'name' => 'Jasmin Lenteria',
            'email' => 'user-2@collab.com',
            'password' => bcrypt('password'),
        ]);
        $user->assignRole('user');

        $user = User::factory()->create([
            'name' => 'User-3',
            'email' => 'user-3@collab.com',
            'password' => bcrypt('password'),
        ]);
        $user->assignRole('user');
    }
}
