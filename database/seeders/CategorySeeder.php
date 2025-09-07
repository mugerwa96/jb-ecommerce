<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
      $catgeories =[
            [
                'name' =>'health Personal',
                'slug' => 'health-personal',
                'image' =>fake()->imageUrl(),
                'color' =>'bg-amber-50'
            ],
            [
                'name' =>"Men's Fashion",
                'slug' => "men's-fashion",
                'image' =>fake()->imageUrl(),
                'color' =>'bg-purple-50'
            ],
            [
                'name' =>"Electronics",
                'slug' => "electronics-and-phone-accessories",
                'image' =>fake()->imageUrl(),
                'color' =>'bg-purple-50'
            ],
        ];
        foreach($catgeories as $category)
        {
            Category::create([
                'name' =>$category['name'],
                'slug' =>$category['slug'],
                'image' =>$category['image'],
                'color' =>$category['color'],
            ]);
        }
    }
}
