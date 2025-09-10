<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $categories = CategoryResource::collection(Category::latest()->get());
        $products = ProductResource::collection(Product::latest()->simplePaginate(10));
        return Inertia::render('frontend/home', [
            'categories' => $categories,
            'products' => $products
        ]);
    }
    public function show($productId)
    {
        try {
            $product = ProductResource::make(Product::with('category')->findOrFail(decrypt($productId)))->resolve();
            return Inertia::render('frontend/products/show', compact('product'));
        } catch (\Exception $th) {
            return to_route('home');
        }
    }
}
