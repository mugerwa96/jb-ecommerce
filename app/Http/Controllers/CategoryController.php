<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Category;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Http\Resources\CategoryResource;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = CategoryResource::collection(Category::latest()->get());
        return Inertia::render('Categories/Index', compact('categories'));
    }
    public function store(Request $request)
    {
        // dd($request->all());
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:categories,name',
            'description' => 'required|string',
            'color' => 'required|string',
            'image' => 'nullable|image|max:2048',
        ]);
        // image
        if($request->hasFile('image')){
            $image=$request->file('image')->store('categories','public');
            $validated['image']=$image;
        }
        $validated['slug'] = Str::slug($validated['name']);
        Category::create($validated);
    }
}
