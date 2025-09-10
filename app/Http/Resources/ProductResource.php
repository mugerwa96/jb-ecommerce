<?php

namespace App\Http\Resources;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' =>encrypt($this->id),
            'name' => ucfirst($this->name),
            'price' => number_format($this->price),
            'image' => $this->image,
            'description' =>$this->description,
            'original_price'=>number_format($this->original_price),
            'in_stock' => $this->in_stock,
            'is_featured' =>$this->is_featured,
            'created_at' => $this->created_at->format('D,d/m/Y'),
              'category' => [
                'id' => $this->category->id,
                'name' => ucfirst($this->category->name)
            ],
        ];
    }
}
