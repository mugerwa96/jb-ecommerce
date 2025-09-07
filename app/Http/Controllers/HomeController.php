<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $categories =Category::select('id','name','slug','image','color')->latest()->get();
        return Inertia::render('frontend/home',compact('categories'));
    }
      public function show()
    {
        return Inertia::render('frontend/products/show');
    }
}
