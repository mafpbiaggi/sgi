<?php

use App\Models\Visitor;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Feature\TestUtils;

beforeEach(fn() => $this->user = TestUtils::createUser());

registerCrudTests([
    'resource'      => 'visitors',
    'label'         => 'visitor',
    'component'     => 'visitors/index',
    'has_show'      => true,
    'total'         => 16,
    'make'          => fn() => TestUtils::createVisitor(),
    'payload'       => [
        'name' => 'visitor-created',
        'email' => 'visitor@visitor',
        'age' => 20,
        'phone' => '(11) 1111-1111',
        'visit_date' => '01/01/2026',
        'referral_source' => '1',
        'record_source' => 2,
    ],
    'assertCreated' => function () {
        $visitor = Visitor::where('name', 'VISITOR-CREATED')->first();

        expect($visitor)->not->toBeNull()
            ->and($visitor->name)->toBe('VISITOR-CREATED');
    },
    'update'        => fn($visitor) => array_merge($visitor->getRawOriginal(), ['name' => 'visitor-updated']),
    'updated'       => ['name' => 'VISITOR-UPDATED'],
    'invalid'       => TestUtils::visitorsInvalidValues(),
]);

test('renders the referral source label on index page', function () {
    $visitor = TestUtils::createVisitor();

    $this->actingAs($this->user)
        ->get(route('visitors.index'))
        ->assertOk()
        ->assertInertia(
            fn(Assert $page) => $page
                ->component('visitors/index')
                ->has('visitors.data', 1)
                ->where('visitors.data.0.id', $visitor->id)
                ->where('visitors.data.0.referral_source_label', 'Indicação')
        );
});

test('renders the record source label on show page', function () {
    $visitor = TestUtils::createVisitor();

    $this->actingAs($this->user)
        ->get(route('visitors.show', $visitor->id))
        ->assertOk()
        ->assertInertia(
            fn(Assert $page) => $page
                ->component('visitors/show')
                ->where('visitor.id', $visitor->id)
                ->where('visitor.record_source_label', 'Interno (SGI)')
        );
});
