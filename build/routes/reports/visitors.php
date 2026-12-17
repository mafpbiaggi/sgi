<?php

use App\Http\Controllers\Reports\VisitorReportController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->prefix('reports/')->group(function () {
    Route::get('/visitors', [VisitorReportController::class, 'index'])->name('visitors_report.index');
    Route::post('/visitors/pdf', [VisitorReportController::class, 'generate'])->name('visitors_report.generate');
});
