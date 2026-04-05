<?php

use App\Http\Controllers\API\CropController;
use App\Http\Controllers\API\LivestockController;
use App\Http\Controllers\API\MarketPriceController;
use App\Http\Controllers\API\TutorialController;
use App\Http\Controllers\API\ForumController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::apiResource('crops', CropController::class);
Route::apiResource('livestock', LivestockController::class);
Route::get('market-prices', [MarketPriceController::class, 'index']);
Route::get('tutorials', [TutorialController::class, 'index']);
Route::get('tutorials/{tutorial}', [TutorialController::class, 'show']);

Route::get('posts', [ForumController::class, 'index']);
Route::post('posts', [ForumController::class, 'storePost']);
Route::post('posts/{post}/comments', [ForumController::class, 'storeComment']);
