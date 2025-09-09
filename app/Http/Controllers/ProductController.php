<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;

use Inertia\Inertia;
use PhpParser\Node\Stmt\TryCatch;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        // if ($request->query) {
        //     $products =ProductResource::collection(Product::where('name', 'like', '%' . $request->query . '%')->get());
        // } else {
            $products = ProductResource::collection(Product::with('category')->latest()->cursorPaginate(10));
        // }

        return Inertia::render('Products/Index', [
            'products' => $products,
            'categories' => CategoryResource::collection(Category::latest()->get())
        ]);
    }
    public function store(Request $request)
    {

        $request->validate([
            'name' => 'required|unique:products,name',
            'price' => 'required'
        ]);

        try {
            Product::create([
                'name' => $request->name,
                'price' => str_replace(',', '', $request->price),
                'original_price' => str_replace(',', '', $request->original_price),
                'colors' => $request->colors,
                'features' => explode(',', $request->features),
                'is_featured' => $request->is_featured ? 1 : 0,
                'category_id' => decrypt($request->category_id),
                'description' => $request->description
            ]);
            return to_route('products.index');
        } catch (\Exception $th) {
            dd($th->getMessage());
        }
    }
}
