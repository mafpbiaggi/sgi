<?php

namespace App\Http\Controllers\Reports;

use App\Enums\ReferralSource;
use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;
use App\Http\Requests\Reports\VisitorReportCreateRequest;
use App\Models\Visitor;
use App\Helpers\DateHelper;
use Mccarlosen\LaravelMpdf\Facades\LaravelMpdf as PDF;
use Symfony\Component\HttpFoundation\Response as HttpResponse;


class VisitorReportController extends Controller
{
    /**
     * Show the visitor's report page.
     */
    public function index(): Response
    {
        $this->authorize('visitors_report.index');

        return Inertia::render('reports/visitors_report/index', [
            'options' => $this->getOptions(),
            'csrfToken' => csrf_token(),
        ]);
    }

    /**
     * Generate PDF report.
     */
    public function generate(VisitorReportCreateRequest $request): HttpResponse
    {
        $request->merge([
            'visit_date_from' => DateHelper::toDatabaseDate($request->input('visit_date_from')),
            'visit_date_to' => DateHelper::toDatabaseDate($request->input('visit_date_to')),
        ]);

        $visitors = Visitor::query()
            ->when($request->filled('visit_date_from'), fn($q) => $q->whereDate('visit_date', '>=', $request->visit_date_from))
            ->when($request->filled('visit_date_to'), fn($q) => $q->whereDate('visit_date', '<=', $request->visit_date_to))
            ->when($request->filled('age_from'), fn($q) => $q->where('age', '>=', $request->age_from))
            ->when($request->filled('age_to'), fn($q) => $q->where('age', '<=', $request->age_to))
            ->when($request->filled('referral_source'), fn($q) => $q->where('referral_source', $request->referral_source))
            ->orderBy('name')
            ->get();

        $data = [
            'title' => 'Relatório de Visitantes',
            'visitors' => $visitors,
            'generate_date' => date("d/m/Y")
        ];

        $pdf = PDF::loadView('pdf.report_visitors', $data);

        return response($pdf->output(), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="report.pdf"',
        ]);
    }

    /**
     * Get option fields to send to view.
     */
    public function getOptions(): array
    {
        return [
            'referral_source_options' => ReferralSource::options(),
        ];
    }
}
