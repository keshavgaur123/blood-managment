<?php

namespace App\Http\Controllers;

use App\Models\Donation;
use App\Models\BloodInventory;
use Illuminate\Http\Request;

class DonationController extends Controller
{
    public function index()
    {
        $donations = Donation::with('donor.user')->get();

        return response()->json([
            'status' => true,
            'message' => 'Donations retrieved successfully',
            'data' => $donations,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'donor_id' => 'required|exists:donors,id',
            'blood_group' => 'required|in:O+,O-,A+,A-,B+,B-,AB+,AB-',
            'units' => 'required|integer|min:1',
        ]);

        $donation = Donation::create($validated);

        // Increase blood inventory
        $inventory = BloodInventory::where('blood_group', $validated['blood_group'])->first();

        if ($inventory) {
            $inventory->increment('units_available', $validated['units']);
        } else {
            BloodInventory::create([
                'blood_group' => $validated['blood_group'],
                'units_available' => $validated['units'],
            ]);
        }

        return response()->json([
            'status' => true,
            'message' => 'Donation recorded and inventory updated successfully',
            'data' => $donation->load('donor.user'),
        ], 201);
    }

    public function show(Donation $donation)
    {
        return response()->json([
            'status' => true,
            'message' => 'Donation retrieved successfully',
            'data' => $donation->load('donor.user'),
        ]);
    }

    public function update(Request $request, Donation $donation)
    {
        $validated = $request->validate([
            'blood_group' => 'sometimes|in:O+,O-,A+,A-,B+,B-,AB+,AB-',
            'units' => 'sometimes|integer|min:1',
        ]);

        $donation->update($validated);

        return response()->json([
            'status' => true,
            'message' => 'Donation updated successfully',
            'data' => $donation->load('donor.user'),
        ]);
    }

    public function destroy(Donation $donation)
    {
        $donation->delete();

        return response()->json([
            'status' => true,
            'message' => 'Donation deleted successfully',
            'data' => null,
        ]);
    }
}
