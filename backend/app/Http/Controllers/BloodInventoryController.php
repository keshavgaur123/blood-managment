<?php

namespace App\Http\Controllers;

use App\Models\BloodInventory;
use Illuminate\Http\Request;

class BloodInventoryController extends Controller
{
    public function index()
    {
        $inventory = BloodInventory::all();

        return response()->json([
            'status' => true,
            'message' => 'Blood inventory retrieved successfully',
            'data' => $inventory,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'blood_group' => 'required|unique:blood_inventories|in:O+,O-,A+,A-,B+,B-,AB+,AB-',
            'units_available' => 'required|integer|min:0',
        ]);

        $inventory = BloodInventory::create($validated);

        return response()->json([
            'status' => true,
            'message' => 'Blood inventory created successfully',
            'data' => $inventory,
        ], 201);
    }

    public function show(BloodInventory $bloodInventory)
    {
        return response()->json([
            'status' => true,
            'message' => 'Blood inventory retrieved successfully',
            'data' => $bloodInventory,
        ]);
    }

    public function update(Request $request, BloodInventory $bloodInventory)
    {
        $validated = $request->validate([
            'units_available' => 'sometimes|integer|min:0',
        ]);

        $bloodInventory->update($validated);

        return response()->json([
            'status' => true,
            'message' => 'Blood inventory updated successfully',
            'data' => $bloodInventory,
        ]);
    }

    public function destroy(BloodInventory $bloodInventory)
    {
        $bloodInventory->delete();

        return response()->json([
            'status' => true,
            'message' => 'Blood inventory deleted successfully',
            'data' => null,
        ]);
    }
}
