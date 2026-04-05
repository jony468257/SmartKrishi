<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Livestock;
use Illuminate\Http\Request;

class LivestockController extends Controller
{
    public function index()
    {
        return response()->json(Livestock::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'name' => 'required|string',
            'type' => 'required|string',
            'birth_date' => 'nullable|date',
            'health_status' => 'nullable|string',
            'vaccination_due' => 'nullable|date',
        ]);

        $livestock = Livestock::create($validated);
        return response()->json($livestock, 201);
    }

    public function show(Livestock $livestock)
    {
        return response()->json($livestock);
    }

    public function update(Request $request, Livestock $livestock)
    {
        $validated = $request->validate([
            'name' => 'string',
            'type' => 'string',
            'birth_date' => 'nullable|date',
            'health_status' => 'nullable|string',
            'vaccination_due' => 'nullable|date',
        ]);

        $livestock->update($validated);
        return response()->json($livestock);
    }

    public function destroy(Livestock $livestock)
    {
        $livestock->delete();
        return response()->json(null, 204);
    }
}
