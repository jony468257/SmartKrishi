<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Crop;
use Illuminate\Http\Request;

class CropController extends Controller
{
    public function index(Request $request)
    {
        // For now, return all crops. In a real app, filter by user.
        return response()->json(Crop::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'name' => 'required|string',
            'sowing_date' => 'required|date',
            'fertilizer' => 'nullable|string',
            'water_schedule' => 'nullable|string',
            'harvest_date' => 'nullable|date',
        ]);

        $crop = Crop::create($validated);
        return response()->json($crop, 201);
    }

    public function show(Crop $crop)
    {
        return response()->json($crop);
    }

    public function update(Request $request, Crop $crop)
    {
        $validated = $request->validate([
            'name' => 'string',
            'sowing_date' => 'date',
            'fertilizer' => 'nullable|string',
            'water_schedule' => 'nullable|string',
            'harvest_date' => 'nullable|date',
        ]);

        $crop->update($validated);
        return response()->json($crop);
    }

    public function destroy(Crop $crop)
    {
        $crop->delete();
        return response()->json(null, 204);
    }
}
