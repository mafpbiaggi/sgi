<?php

use Spatie\Permission\Models\Role;
use Tests\Feature\TestUtils;

beforeEach(fn() => $this->user = TestUtils::createUser());

registerCrudTests([
    'resource'      => 'roles',
    'label'         => 'role',
    'component'     => 'iam/roles/index',
    'total'         => 16,
    'make'          => fn($user, $i) => TestUtils::createRole("role-$i"),
    'payload'       => ['name' => 'test-created'],
    'assertCreated' => fn() => expect(Role::where('name', 'test-created')->exists())->toBeTrue(),
    'update'        => ['name' => 'test.new'],
    'updated'       => ['name' => 'test.new'],
    'invalid'       => TestUtils::rolesInvalidValues(),
    'forbidden'     => ['name' => 'role.forbidden'],
]);
