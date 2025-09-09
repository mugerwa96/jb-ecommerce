<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $categories =CategoryResource::collection(Category::latest()->get());
        return Inertia::render('frontend/home',compact('categories'));
    }
      public function show()
    {
        return Inertia::render('frontend/products/show');
    }
}
