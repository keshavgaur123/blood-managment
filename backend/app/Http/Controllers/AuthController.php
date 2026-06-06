<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Donor;
use App\Models\Hospital;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:6',
            'role' => 'required|in:admin,donor,hospital,organization',
            'phone' => 'required_if:role,donor',
            'address' => 'required_if:role,donor',
            'blood_group' => 'required_if:role,donor|in:O+,O-,A+,A-,B+,B-,AB+,AB-',
            'hospital_name' => 'required_if:role,hospital',
            'website' => 'nullable',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
        ]);

        if ($validated['role'] === 'donor') {
            Donor::create([
                'user_id' => $user->id,
                'blood_group' => $validated['blood_group'],
                'phone' => $validated['phone'],
                'address' => $validated['address'],
            ]);
        }

        if ($validated['role'] === 'hospital') {
            Hospital::create([
                'user_id' => $user->id,
                'hospital_name' => $validated['hospital_name'],
                'address' => $validated['address'] ?? '',
                'phone' => $validated['phone'] ?? '',
                'website' => $validated['website'],
            ]);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'status' => true,
            'message' => 'User registered successfully',
            'data' => [
                'user' => $user,
                'token' => $token,
            ],
        ], 201);
    }

    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $validated['email'])->first();

        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'status' => false,
                'message' => 'Invalid credentials',
                'data' => null,
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'status' => true,
            'message' => 'Login successful',
            'data' => [
                'user' => $user,
                'token' => $token,
            ],
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'status' => true,
            'message' => 'Logout successful',
            'data' => null,
        ]);
    }
}
