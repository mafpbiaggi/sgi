<?php

namespace App\Http\Controllers;

use App\Enums\MembershipStatus;
use App\Enums\MembershipType;
use App\Enums\AdmissionReason;
use App\Enums\DismissalReason;
use App\Enums\Gender;
use App\Enums\MaritalStatus;
use App\Enums\EducationalLevel;
use App\Enums\Boolean;
use App\Models\Member;
use App\Models\MemberAdmission;
use App\Http\Requests\MemberStoreRequest;
use App\Http\Requests\MemberUpdateRequest;
use App\Helpers\DateHelper;
use App\Helpers\RequestHelper;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class MemberController extends Controller
{
    /**
     * Show the member's page.
     */
    public function index(): Response
    {
        $this->authorize('members.index');

        $active = $this->getMembers(MembershipStatus::Active->value, 'active_page');
        $total_active = $this->getTotalMembersStatus(MembershipStatus::Active->value);

        $separated = $this->getMembers(MembershipStatus::SeparatedRol->value, 'separated_page');
        $total_separated = $this->getTotalMembersStatus(MembershipStatus::SeparatedRol->value);

        $dismissed = $this->getMembers(MembershipStatus::Dismissed->value, 'dismissed_page');
        $total_dismissed = $this->getTotalMembersStatus(MembershipStatus::Dismissed->value);

        $pending = $this->getMembers(MembershipStatus::Pending->value, 'pending_page');
        $total_pending = $this->getTotalMembersStatus(MembershipStatus::Pending->value);

        return Inertia::render('members/index', [
            'members_active' => $active,
            'members_separated' => $separated,
            'members_dismissed' => $dismissed,
            'members_pending' => $pending,
            'total_active' => $total_active,
            'total_separated' => $total_separated,
            'total_dismissed' => $total_dismissed,
            'total_pending' => $total_pending,
            'total' => ($total_active + $total_separated),
        ]);
    }

    /**
     * Show the member's create page.
     */
    public function create(): Response
    {
        $this->authorize('members.create');

        return Inertia::render('members/create', [
            'options' => $this->getOptions(),
        ]);
    }

    /**
     * Stores the member information.
     */
    public function store(MemberStoreRequest $request): RedirectResponse
    {
        return $this->withToastFeedback(
            action: function () use ($request) {
                $data = $request->safe()->merge([
                    'birth_date' => DateHelper::toDatabaseDate($request->input('birth_date')),
                    'marriage_date' => DateHelper::toDatabaseDate($request->input('marriage_date')),
                    'baptism_date' => DateHelper::toDatabaseDate($request->input('baptism_date')),
                    'profession_of_faith_date' => DateHelper::toDatabaseDate($request->input('profession_of_faith_date')),
                    'admission' => [
                        ...$request->input('admission'),
                        'admission_date' => DateHelper::toDatabaseDate($request->input('admission.admission_date')),
                        'dismissal_date' => DateHelper::toDatabaseDate($request->input('admission.dismissal_date')),
                    ],
                ])->all();

                $admissionData = RequestHelper::sanitize($data['admission']);
                unset($data['admission']);

                $sanitized = RequestHelper::sanitize($data);
                $member = Member::create($sanitized);

                $admission = new MemberAdmission($admissionData);
                $admission->user_id = $request->user()->id;
                $member->admissions()->save($admission);
            },
            successMessage: __('Membro cadastrado.'),
            errorMessage: __('Membro não pôde ser cadastrado.'),
            redirectRoute: 'members.index',
            errorRoute: 'members.create',
        );
    }

    /**
     * Show the member's information page.
     */
    public function show(Member $member): Response
    {
        $this->authorize('members.show');

        return Inertia::render('members/show', [
            'member' => $member->load('currentAdmission'),
            'admissions' => $member->admissions()->get(),
        ]);
    }

    /**
     * Show the member's edit page.
     */
    public function edit(Member $member): Response
    {
        $this->authorize('members.edit');

        return Inertia::render('members/edit', [
            'member' => $member->load('currentAdmission'),
            'options' => $this->getOptions(),
        ]);
    }

    /**
     * Update the member information.
     */
    public function update(MemberUpdateRequest $request, Member $member): RedirectResponse
    {
        return $this->withToastFeedback(
            action: function () use ($request, $member) {
                $data = $request->safe()->merge([
                    'birth_date' => DateHelper::toDatabaseDate($request->input('birth_date')),
                    'marriage_date' => DateHelper::toDatabaseDate($request->input('marriage_date')),
                    'baptism_date' => DateHelper::toDatabaseDate($request->input('baptism_date')),
                    'profession_of_faith_date' => DateHelper::toDatabaseDate($request->input('profession_of_faith_date')),
                    'admission' => [
                        ...$request->input('admission'),
                        'admission_date' => DateHelper::toDatabaseDate($request->input('admission.admission_date')),
                        'dismissal_date' => DateHelper::toDatabaseDate($request->input('admission.dismissal_date')),
                    ],
                ])->all();

                $admissionData = RequestHelper::sanitize($data['admission']);
                unset($data['admission']);

                $sanitized = RequestHelper::sanitize($data);
                $member->update($sanitized);

                $current = $member->currentAdmission;

                $typeChanged = $current === null
                    || $current->membership_type->value !== (int) $admissionData['membership_type'];


                if ($typeChanged) {
                    $admission = new MemberAdmission($admissionData);
                    $admission->user_id = $request->user()->id;
                } else {
                    $admission = $current;
                    $admission->fill($admissionData);
                }

                $member->admissions()->save($admission);

                return true;
            },
            successMessage: __('Membro editado.'),
            errorMessage: __('Membro não pôde ser editado.'),
            redirectRoute: 'members.index',
            errorRoute: 'members.edit',
        );
    }

    /**
     * Delete the member.
     */
    public function destroy(Member $member): RedirectResponse
    {
        $this->authorize('members.destroy');

        return $this->withToastFeedback(
            action: function () use ($member) {
                return $member->delete();
            },
            successMessage: __('Membro deletado.'),
            errorMessage: __('Membro não pôde ser deletado.'),
            redirectRoute: 'members.index',
            errorRoute: 'members.index',
        );
    }

    /**
     * Get members of a specific membership status.
     */
    public function getMembers(int $membership_status, string $pageName = 'page')
    {
        return Member::with('currentAdmission')
            ->whereHas('currentAdmission', fn($q) => $q->where('membership_status', $membership_status))
            ->orderBy('name')
            ->paginate(50, pageName: $pageName)
            ->withQueryString();
    }

    /**
     * Get total count of members of a specific membership status.
     */
    public function getTotalMembersStatus(int $membership_status)
    {
        return Member::whereHas('currentAdmission', fn($q) => $q->where('membership_status', $membership_status))
            ->count();
    }

    /**
     * Get option fields to send to view.
     */
    public function getOptions(): array
    {
        return [
            'membership_type_options' => MembershipType::options(),
            'membership_status_options' => MembershipStatus::options(),
            'admission_reason_options' => AdmissionReason::options(),
            'dismissal_reason_options' => DismissalReason::options(),
            'gender_options' => Gender::options(),
            'marital_status_options' => MaritalStatus::options(),
            'educational_level_options' => EducationalLevel::options(),
            'is_under_discipline_options' => Boolean::options(),
            'is_baptized_options' => Boolean::options(),
            'has_professed_faith_options' => Boolean::options(),
        ];
    }
}
