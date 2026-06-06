<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DonorController;
use App\Http\Controllers\HospitalController;
use App\Http\Controllers\DonationController;
use App\Http\Controllers\BloodInventoryController;
use App\Http\Controllers\BloodRequestController;

Route::get('/test', function () {
    return response()->json([
        'status' => true,
        'message' => 'Laravel API working',
        'data' => null,
    ]);
});

// Public Auth Routes
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

// Protected Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/user', fn(Request $r) => response()->json([
        'status' => true,
        'message' => 'User data',
        'data' => $r->user(),
    ]));

    // Donor Routes
    Route::apiResource('donors', DonorController::class);

    // Hospital Routes
    Route::apiResource('hospitals', HospitalController::class);

    // Donation Routes
    Route::apiResource('donations', DonationController::class);

    // Blood Inventory Routes
    Route::apiResource('blood-inventory', BloodInventoryController::class);

    // Blood Request Routes - with admin approval
    Route::apiResource('blood-requests', BloodRequestController::class);
    Route::post('/blood-requests/{bloodRequest}/approve', [BloodRequestController::class, 'approve'])
        ->middleware('role:admin');
    Route::post('/blood-requests/{bloodRequest}/reject', [BloodRequestController::class, 'reject'])
        ->middleware('role:admin');
});
