<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\Comment;
use Illuminate\Http\Request;

class ForumController extends Controller
{
    public function index()
    {
        return response()->json(Post::with('user', 'comments.user')->latest()->get());
    }

    public function storePost(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'title' => 'required|string',
            'content' => 'required|string',
        ]);

        $post = Post::create($validated);
        return response()->json($post->load('user'), 201);
    }

    public function storeComment(Request $request, Post $post)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'comment' => 'required|string',
        ]);

        $comment = $post->comments()->create([
            'user_id' => $validated['user_id'],
            'comment' => $validated['comment'],
        ]);

        return response()->json($comment->load('user'), 201);
    }
}
