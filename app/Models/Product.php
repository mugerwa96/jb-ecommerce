<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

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
    protected $casts = [
        'is_featured' => "boolean",
        'in_stock' => "boolean",
        'sizes' => 'array',
        'colors' =>"array",
        "features" =>"array"
    ];
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
    /*
    *Get Similar products
    */
    public function scopeSimilarProducts($query, $productId)
    {
        $product = static::findOrFail($productId);
        return $query->where('category_id', $product->category_id)
            ->where('id', '!=', $productId);
    }
}
