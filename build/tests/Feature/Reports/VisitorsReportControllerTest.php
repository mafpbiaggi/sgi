<?php

use Inertia\Testing\AssertableInertia as Assert;
use Tests\Feature\TestUtils;

beforeEach(fn() => $this->user = TestUtils::createUser());

function generateReport(array $payload = [])
{
    return test()->actingAs(test()->user)
        ->post(route('visitors_report.generate'), $payload);
}

test('renders the visitors report page', function () {
    $this->actingAs($this->user)
        ->get(route('visitors_report.index'))
        ->assertOk()
        ->assertInertia(
            fn(Assert $page) => $page
                ->component('reports/visitors_report/index')
                ->has('options.referral_source_options')
                ->has('csrfToken')
        );
});

test('generates the report', function () {
    generateReport()->assertOk();
});

test('rejects invalid values', function (array $payload, string $field) {
    generateReport($payload)->assertSessionHasErrors($field);
})->with([
    'referral_source'           => [['referral_source' => 'invpalido'], 'referral_source'],
    'visit_date_from'           => [['visit_date_from' => 'abcde'], 'visit_date_from'],
    'visit_date_to'             => [['visit_date_to' => 'inválido'], 'visit_date_to'],
    'date_to before date_from'  => [['visit_date_from' => '31/03/2026', 'visit_date_to' => '01/03/2026'], 'visit_date_to'],
    'age_from'                  => [['age_from' => 'string'], 'age_from'],
    'age_to above max (110)'    => [['age_to' => 120], 'age_to'],
    'age_to less than age_from' => [['age_from' => 50, 'age_to' => 30], 'age_to'],
]);

test('accepts valid payloads', function (array $payload) {
    generateReport($payload)->assertOk();
})->with([
    'no filters'     => [[]],
    'equal dates'    => [['visit_date_from' => '16/03/2026', 'visit_date_to' => '16/03/2026']],
    'only date_from' => [['visit_date_from' => '15/03/2026']],
    'only date_to'   => [['visit_date_to' => '17/03/2026']],
    'equal ages'     => [['age_from' => 22, 'age_to' => 22]],
    'only age_from'  => [['age_from' => 19]],
    'only age_to'    => [['age_to' => 18]],
]);

test('forbids visitors report actions for a user without permissions', function (string $route, string $method) {
    $user = TestUtils::createUser(false);

    $this->actingAs($user)->{$method}(route($route))->assertForbidden();
})->with([
    'index'    => ['visitors_report.index', 'get'],
    'generate' => ['visitors_report.generate', 'post'],
]);
