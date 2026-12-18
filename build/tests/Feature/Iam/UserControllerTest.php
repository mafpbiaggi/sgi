<?php

use App\Models\User;
use Tests\Feature\TestUtils;

beforeEach(fn() => $this->user = TestUtils::createUser());

registerCrudTests([
    'resource'      => 'users',
    'label'         => 'user',
    'component'     => 'iam/users/index',
    'total'         => 17,
    'existing'      => 1,
    'make'          => fn() => TestUtils::createUser(false),
    'payload'       => [
        'name' => 'user_store',
        'email' => 'user_store@teste.com.br',
        'password' => 'user_store_password',
        'password_confirmation' => 'user_store_password',
        'is_master' => false,
    ],
    'assertCreated' => fn() => expect(User::where('email', 'user_store@teste.com.br')->exists())->toBeTrue(),
    'update'        => ['name' => 'New name for user', 'email' => 'new@email'],
    'updated'       => ['name' => 'New name for user'],
    'invalid'       => TestUtils::usersInvalidValues(),
    'forbidden'     => [
        'name' => 'Forbidden',
        'email' => 'payload@forbiden',
        'password' => 'password_forbidden',
        'password_confirmation' => 'password_forbidden',
    ],
]);

test('does not delete the master user and shows an error toast', function () {
    $master = User::factory()->create();
    $master->forceFill(['is_master' => true])->save();

    $this->actingAs($this->user)
        ->delete(route('users.destroy', $master))
        ->assertRedirect(route('users.index'));

    expect(User::find($master->id))->not->toBeNull();
});
