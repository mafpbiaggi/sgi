<?php

use App\Models\Member;
use Tests\Feature\TestUtils;

beforeEach(fn() => $this->user = TestUtils::createUser());

function createMember()
{
    return TestUtils::createMember(test()->user->id);
}

function memberPayloadWith(array $overrides = [], array $admission = [])
{
    $payload = TestUtils::memberPayload();
    $payload['admission'] = array_merge($payload['admission'], $admission);

    return array_merge($payload, $overrides);
}

registerCrudTests([
    'resource'      => 'members',
    'label'         => 'member',
    'component'     => 'members/index',
    'key'           => 'members_active',
    'page_param'    => 'active_page',
    'per_page'      => 50,
    'total'         => 51,
    'make'          => fn($user) => TestUtils::createMember($user->id),
    'payload'       => TestUtils::memberPayload(),
    'assertCreated' => function ($user) {
        $member = Member::with('currentAdmission')->where('name', 'MEMBER-CREATED')->first();

        expect($member)->not->toBeNull()
            ->and($member->name)->toBe('MEMBER-CREATED')
            ->and($member->currentAdmission->admission_order)->toBe('C001')
            ->and($member->currentAdmission->user_id)->toBe($user->id);
    },
    'update'        => fn($member) => array_merge(
        $member->getRawOriginal(),
        ['name' => 'member-updated'],
        ['admission' => $member->currentAdmission->getRawOriginal()],
    ),
    'updated'       => ['name' => 'MEMBER-UPDATED'],
    'invalid'       => TestUtils::membersInvalidValues(),
]);

test('does not create a member without admission data', function () {
    $payload = TestUtils::memberPayload();
    unset($payload['admission']);

    $this->actingAs($this->user)
        ->post(route('members.store'), $payload)
        ->assertSessionHasErrors('admission');

    // O nome é gravado em maiúsculas, então a verificação precisa usar o valor normalizado.
    $this->assertDatabaseMissing('members', ['name' => 'MEMBER-CREATED']);
});

test('creates a new admission when membership_type changes', function () {
    $member = createMember();

    $payload = memberPayloadWith(admission: [
        'membership_type' => 2,
        'admission_order' => 'C002',
    ]);

    $this->actingAs($this->user)
        ->put(route('members.update', $member), $payload)
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('members.index'));

    expect($member->admissions()->count())->toBe(2)
        ->and($member->fresh()->currentAdmission->admission_order)->toBe('C002');
});

test('updates the current admission when membership_status is unchanged', function () {
    $member = createMember();

    $payload = memberPayloadWith(admission: ['admission_order' => 'C002']);

    $this->actingAs($this->user)
        ->put(route('members.update', $member), $payload)
        ->assertSessionHasNoErrors();

    expect($member->admissions()->count())->toBe(1)
        ->and($member->fresh()->currentAdmission->admission_order)->toBe('C002');
});
