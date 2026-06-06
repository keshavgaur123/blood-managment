<?php

namespace App\Http\Controllers;

use App\Models\Donor;
use Illuminate\Http\Request;

class DonorController extends Controller
{
    public function index()
    {
        $donors = Donor::with('user')->get();

        return response()->json([
            'status' => true,
            'message' => 'Donors retrieved successfully',
            'data' => $donors,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'blood_group' => 'required|in:O+,O-,A+,A-,B+,B-,AB+,AB-',
            'phone' => 'required|string|max:20',
            'address' => 'required|string',
        ]);

        $donor = Donor::create($validated);

        return response()->json([
            'status' => true,
            'message' => 'Donor created successfully',
            'data' => $donor->load('user'),
        ], 201);
    }

    public function show(Donor $donor)
    {
        return response()->json([
            'status' => true,
            'message' => 'Donor retrieved successfully',
            'data' => $donor->load('user'),
        ]);
    }

    public function update(Request $request, Donor $donor)
    {
        $validated = $request->validate([
            'blood_group' => 'sometimes|in:O+,O-,A+,A-,B+,B-,AB+,AB-',
            'phone' => 'sometimes|string|max:20',
            'address' => 'sometimes|string',
        ]);

        $donor->update($validated);

        return response()->json([
            'status' => true,
            'message' => 'Donor updated successfully',
            'data' => $donor->load('user'),
        ]);
    }

    public function destroy(Donor $donor)
    {
        $donor->delete();

        return response()->json([
            'status' => true,
            'message' => 'Donor deleted successfully',
            'data' => null,
        ]);
    }
}
