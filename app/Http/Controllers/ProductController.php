<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

use Inertia\Inertia;


class ProductController extends Controller
{
    public function index()
    {
        $products = ProductResource::collection(Product::with('category')->latest()->cursorPaginate(10));
        return Inertia::render('Products/Index', [
            'products' => $products,
            'categories' => CategoryResource::collection(Category::latest()->get())
        ]);
    }
    public function store(Request $request)
    {

        $request->validate([
            'name' => 'required|unique:products,name',
            'price' => 'required',
            'original_price' => 'required',
            'category_id' => 'required',
            'description' => 'required|string:255',
            'is_featured' => 'required',
            'image' => 'nullable|image|max:2048'
        ]);

        try {
            // image
            if ($request->hasFile('image')) {
                $image = $request->file('image')->store('products', 'public');
            }
            Product::create([
                'name' => $request->name,
                'price' => str_replace(',', '', $request->price),
                'original_price' => str_replace(',', '', $request->original_price),
                'colors' => $request->colors,
                'features' => explode(',', $request->features),
                'is_featured' => $request->is_featured ? 1 : 0,
                'category_id' => $request->category_id,
                'description' => $request->description,
                'image' => $image
            ]);
            return to_route('products.index');
        } catch (\Exception $th) {
            dd($th->getMessage());
        }
    }
}
