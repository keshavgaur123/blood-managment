<?php

namespace App\Http\Controllers;

use App\Models\BloodRequest;
use App\Models\BloodInventory;
use Illuminate\Http\Request;

class BloodRequestController extends Controller
{
    public function index()
    {
        $requests = BloodRequest::with('hospital.user')->get();

        return response()->json([
            'status' => true,
            'message' => 'Blood requests retrieved successfully',
            'data' => $requests,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'hospital_id' => 'required|exists:hospitals,id',
            'blood_group' => 'required|in:O+,O-,A+,A-,B+,B-,AB+,AB-',
            'units' => 'required|integer|min:1',
        ]);

        $bloodRequest = BloodRequest::create([
            'hospital_id' => $validated['hospital_id'],
            'blood_group' => $validated['blood_group'],
            'units' => $validated['units'],
            'status' => 'pending',
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Blood request created successfully',
            'data' => $bloodRequest->load('hospital.user'),
        ], 201);
    }

    public function show(BloodRequest $bloodRequest)
    {
        return response()->json([
            'status' => true,
            'message' => 'Blood request retrieved successfully',
            'data' => $bloodRequest->load('hospital.user'),
        ]);
    }

    public function update(Request $request, BloodRequest $bloodRequest)
    {
        $validated = $request->validate([
            'units' => 'sometimes|integer|min:1',
        ]);

        $bloodRequest->update($validated);

        return response()->json([
            'status' => true,
            'message' => 'Blood request updated successfully',
            'data' => $bloodRequest->load('hospital.user'),
        ]);
    }

    public function destroy(BloodRequest $bloodRequest)
    {
        $bloodRequest->delete();

        return response()->json([
            'status' => true,
            'message' => 'Blood request deleted successfully',
            'data' => null,
        ]);
    }

    public function approve(Request $request, BloodRequest $bloodRequest)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'status' => false,
                'message' => 'Unauthorized - Only admin can approve requests',
                'data' => null,
            ], 403);
        }

        // Check inventory
        $inventory = BloodInventory::where('blood_group', $bloodRequest->blood_group)->first();

        if (!$inventory || $inventory->units_available < $bloodRequest->units) {
            return response()->json([
                'status' => false,
                'message' => 'Insufficient blood inventory',
                'data' => null,
            ], 400);
        }

        // Update request status
        $bloodRequest->update(['status' => 'approved']);

        // Decrease inventory
        $inventory->decrement('units_available', $bloodRequest->units);

        return response()->json([
            'status' => true,
            'message' => 'Blood request approved and inventory updated',
            'data' => $bloodRequest->load('hospital.user'),
        ]);
    }

    public function reject(Request $request, BloodRequest $bloodRequest)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'status' => false,
                'message' => 'Unauthorized - Only admin can reject requests',
                'data' => null,
            ], 403);
        }

        $validated = $request->validate([
            'reason' => 'required|string',
        ]);

        $bloodRequest->update([
            'status' => 'rejected',
            'reason' => $validated['reason'],
        ]);

        return response()->json([
            'status' => true,
            'message' => 'Blood request rejected',
            'data' => $bloodRequest->load('hospital.user'),
        ]);
    }
}
