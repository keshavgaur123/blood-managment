<?php

namespace App\Http\Controllers;

use App\Models\Hospital;
use Illuminate\Http\Request;

class HospitalController extends Controller
{
    public function index()
    {
        $hospitals = Hospital::with('user')->get();

        return response()->json([
            'status' => true,
            'message' => 'Hospitals retrieved successfully',
            'data' => $hospitals,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'hospital_name' => 'required|string|max:255',
            'address' => 'required|string',
            'phone' => 'sometimes|string|max:20',
            'website' => 'sometimes|url',
        ]);

        $hospital = Hospital::create($validated);

        return response()->json([
            'status' => true,
            'message' => 'Hospital created successfully',
            'data' => $hospital->load('user'),
        ], 201);
    }

    public function show(Hospital $hospital)
    {
        return response()->json([
            'status' => true,
            'message' => 'Hospital retrieved successfully',
            'data' => $hospital->load('user'),
        ]);
    }

    public function update(Request $request, Hospital $hospital)
    {
        $validated = $request->validate([
            'hospital_name' => 'sometimes|string|max:255',
            'address' => 'sometimes|string',
            'phone' => 'sometimes|string|max:20',
            'website' => 'sometimes|url',
        ]);

        $hospital->update($validated);

        return response()->json([
            'status' => true,
            'message' => 'Hospital updated successfully',
            'data' => $hospital->load('user'),
        ]);
    }

    public function destroy(Hospital $hospital)
    {
        $hospital->delete();

        return response()->json([
            'status' => true,
            'message' => 'Hospital deleted successfully',
            'data' => null,
        ]);
    }
}
