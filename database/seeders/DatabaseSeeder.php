<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Crop;
use App\Models\Livestock;
use App\Models\MarketPrice;
use App\Models\Tutorial;
use App\Models\Post;
use App\Models\Comment;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $user = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // CropSeeder
        Crop::create([
            'user_id' => $user->id,
            'name' => '稻米 (Rice)',
            'type' => '谷物 (Cereal)',
            'planted_at' => now()->subMonths(2),
            'expected_harvest_at' => now()->addMonths(2),
            'status' => 'Growing',
        ]);
        Crop::create([
            'user_id' => $user->id,
            'name' => '西红柿 (Tomato)',
            'type' => '蔬菜 (Vegetable)',
            'planted_at' => now()->subDays(15),
            'expected_harvest_at' => now()->addMonths(1),
            'status' => 'Growing',
        ]);

        // LivestockSeeder
        Livestock::create([
            'user_id' => $user->id,
            'name' => '奶牛 (Cow)',
            'species' => 'Bovine',
            'breed' => 'Holstein',
            'birth_date' => now()->subYears(2),
            'health_status' => 'Healthy',
        ]);

        // MarketPriceSeeder
        MarketPrice::create([
            'item_name' => '稻米 (Rice)',
            'category' => 'Grain',
            'price' => 3.50,
            'unit' => 'kg',
            'location' => 'Dhaka',
        ]);

        // TutorialSeeder
        Tutorial::create([
            'title' => '如何种植水稻',
            'description' => '水稻种植需要充足的水分和阳光...',
            'content_type' => 'blog',
            'content_url' => 'https://example.com/rice',
            'thumbnail' => 'https://images.unsplash.com/photo-1500651230702-0e2d8a4944ad',
        ]);

        // ForumSeeder (Post)
        $post = Post::create([
            'user_id' => $user->id,
            'title' => '关于病虫害防治的讨论',
            'content' => '最近发现西红柿叶子发黄，大家有什么建议吗？',
        ]);

        Comment::create([
            'post_id' => $post->id,
            'user_id' => $user->id,
            'comment' => '试试用有机肥。',
        ]);
    }
}
