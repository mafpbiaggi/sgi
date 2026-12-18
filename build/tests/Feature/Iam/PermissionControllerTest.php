<?php

use Spatie\Permission\Models\Permission;
use Tests\Feature\TestUtils;

beforeEach(fn() => $this->user = TestUtils::createUser());

registerCrudTests([
    'resource'      => 'permissions',
    'label'         => 'permission',
    'component'     => 'iam/permissions/index',
    'total'         => 16,
    'make'          => fn($user, $i) => TestUtils::createPermission("permission.$i"),
    'payload'       => ['name' => 'test.created'],
    'assertCreated' => fn() => expect(Permission::where('name', 'test.created')->exists())->toBeTrue(),
    'update'        => ['name' => 'test.new'],
    'updated'       => ['name' => 'test.new'],
    'invalid'       => TestUtils::permissionsInvalidValues(),
    'forbidden'     => ['name' => 'permission.forbidden'],
]);
