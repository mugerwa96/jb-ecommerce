<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;

use Inertia\Inertia;
use PhpParser\Node\Stmt\TryCatch;

class ProductController extends Controller
{
    public function index()
    {
        $products =ProductResource::collection(Product::latest()->get());
        return Inertia::render('Products/Index', compact('products'));
    }
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:products,name',
            'price' =>'required'
        ]);
        // ($request->price);

      Product::create([
            'name' => $request->name,
            'price' =>str_replace(',','',$request->price)
        ]);
        return to_route('products.index');
    }
    public function show($productId)
    {
        try{
        $product = Product::findOrFail(decrypt($productId));
        return Inertia::render('Products/Index', [
            'product' => $product,
        ]);
    }catch(\Exception $e){
        return Inertia::render('Products/Index');
    }
}
}
