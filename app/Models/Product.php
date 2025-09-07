<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    /** @use HasFactory<\Database\Factories\ProductFactory> */
    use HasFactory;
    protected $fillable = [
        "category_id",
        "name",
        "slug",
        "original_price",
        "price",
        "rating",
        "review_count",
        "description",
        "features",
        "image",
        "images",
        "colors",
        "sizes",
        "is_featured",
        "in_stock"
    ];
}
