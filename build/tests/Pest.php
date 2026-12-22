<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Feature\TestUtils;
use Tests\TestCase;

/*
|--------------------------------------------------------------------------
| Test Case
|--------------------------------------------------------------------------
|
| The closure you provide to your test functions is always bound to a specific PHPUnit test
| case class. By default, that class is "PHPUnit\Framework\TestCase". Of course, you may
| need to change it using the "pest()" function to bind different classes or traits.
|
*/

pest()->extend(TestCase::class)
    ->use(RefreshDatabase::class)
    ->in('Feature');

/*
|--------------------------------------------------------------------------
| Expectations
|--------------------------------------------------------------------------
|
| When you're writing tests, you often need to check that values meet certain conditions. The
| "expect()" function gives you access to a set of "expectations" methods that you can use
| to assert different things. Of course, you may extend the Expectation API at any time.
|
*/

expect()->extend('toBeOne', function () {
    return $this->toBe(1);
});

/*
|--------------------------------------------------------------------------
| Functions
|--------------------------------------------------------------------------
|
| Shared helpers for CRUD tests (members, visitors, users, roles e permissions).
|
*/

/**
 * Transform ['field' => 'invalid value'] in a dataset named by field.
 */
function invalidFieldsDataset(array $values): array
{
    $dataset = [];

    foreach ($values as $field => $value) {
        $dataset[$field] = [$field, $value];
    }

    return $dataset;
}

/**
 * Registers default tests for a CRUD
 *
 * Obrigatory keys:
 *    resource, label, component, total, make(user, i), payload, assertCreated(user),
 *    update (array|Closure(record)), updated (field => expected value), invalid.
 *
 * Optional keys:
 *    key (Inertia prop, default = resource), per_page (15), page_param ('page'),
 *    existing (records that exists before seeding), forbidden (array|Closure(record),
 *    default = getRawOriginal() of record), has_show (bool, default = false).
 *
 * The tests assume that the caller defines $this->user no beforeEach.
 */
function registerCrudTests(array $c): void
{
    $r = $c['resource'];
    $label = $c['label'];
    $make = $c['make'];

    test("renders the $label index page", function () use ($r, $c) {
        $this->actingAs($this->user)
            ->get(route("$r.index"))
            ->assertOk()
            ->assertInertia(fn(Assert $page) => $page->component($c['component']));
    });

    test("paginates the $label index page", function () use ($r, $c, $make) {
        $key = $c['key'] ?? $r;
        $perPage = $c['per_page'] ?? 15;
        $pageParam = $c['page_param'] ?? 'page';
        $lastPage = (int) ceil($c['total'] / $perPage);
        $remaining = $c['total'] - $perPage * ($lastPage - 1);

        for ($i = 0; $i < $c['total'] - ($c['existing'] ?? 0); $i++) {
            $make($this->user, $i);
        }

        $this->actingAs($this->user)
            ->get(route("$r.index"))
            ->assertOk()
            ->assertInertia(
                fn(Assert $page) => $page
                    ->component($c['component'])
                    ->has("$key.data", $perPage)
                    ->where("$key.current_page", 1)
                    ->where("$key.last_page", $lastPage)
                    ->where("$key.total", $c['total'])
            );

        $this->actingAs($this->user)
            ->get(route("$r.index", [$pageParam => 2]))
            ->assertOk()
            ->assertInertia(
                fn(Assert $page) => $page
                    ->component($c['component'])
                    ->has("$key.data", $remaining)
                    ->where("$key.current_page", 2)
            );
    });

    test("renders the $label create page", function () use ($r) {
        $this->actingAs($this->user)
            ->get(route("$r.create"))
            ->assertOk();
    });

    test("renders the $label edit page", function () use ($r, $make) {
        $record = $make($this->user, 0);

        $this->actingAs($this->user)
            ->get(route("$r.edit", $record->id))
            ->assertOk();
    });

    if ($c['has_show'] ?? false) {
        test("renders the $label show page", function () use ($r, $make) {
            $record = $make($this->user, 0);

            $this->actingAs($this->user)
                ->get(route("$r.show", $record->id))
                ->assertOk();
        });
    }

    test("creates a $label", function () use ($r, $c) {
        $this->actingAs($this->user)
            ->post(route("$r.store"), $c['payload'])
            ->assertSessionHasNoErrors()
            ->assertRedirect(route("$r.index"));

        $c['assertCreated']($this->user);
    });

    test("updates a $label", function () use ($r, $c, $make) {
        $record = $make($this->user, 0);

        $this->actingAs($this->user)
            ->put(route("$r.update", $record), value($c['update'], $record))
            ->assertSessionHasNoErrors()
            ->assertRedirect(route("$r.index"));

        foreach ($c['updated'] as $field => $expected) {
            expect($record->fresh()->{$field})->toBe($expected);
        }
    });

    test("deletes a $label", function () use ($r, $make) {
        $record = $make($this->user, 0);

        $this->actingAs($this->user)
            ->delete(route("$r.destroy", $record->id))
            ->assertSessionHasNoErrors()
            ->assertRedirect(route("$r.index"));

        expect($record->fresh())->toBeNull();
    });

    test("rejects invalid values on $label creation", function (string $field, mixed $value) use ($r) {
        $this->actingAs($this->user)
            ->post(route("$r.store"), [$field => $value])
            ->assertSessionHasErrors($field);
    })->with(invalidFieldsDataset($c['invalid']));

    test("rejects invalid values on $label update", function (string $field, mixed $value) use ($r, $make) {
        $record = $make($this->user, 0);

        $this->actingAs($this->user)
            ->put(route("$r.update", $record->id), [$field => $value])
            ->assertSessionHasErrors($field);
    })->with(invalidFieldsDataset($c['invalid']));

    test("forbids $label actions for a user without permissions", function (string $action, string $method) use ($r, $c, $make) {
        $actor = TestUtils::createUser(false);
        $record = $make($actor, 0);

        $uri = route("$r.$action", $record->id);
        $payload = value($c['forbidden'] ?? fn($record) => $record->getRawOriginal(), $record);
        $request = $this->actingAs($actor);

        $response = in_array($method, ['get', 'delete'])
            ? $request->{$method}($uri)
            : $request->{$method}($uri, $payload);

        $response->assertForbidden();
    })->with([
        'index'   => ['index', 'get'],
        'create'  => ['create', 'get'],
        'edit'    => ['edit', 'get'],
        'store'   => ['store', 'post'],
        'update'  => ['update', 'put'],
        'destroy' => ['destroy', 'delete'],
        ...(($c['has_show'] ?? false) ? ['show' => ['show', 'get']] : []),
    ]);
}
