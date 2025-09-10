
import React, { useState, useEffect, useRef } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Heart,
  ShoppingCart,
  Eye,
  Tag,
} from "lucide-react";
import { Link, usePage } from "@inertiajs/react";
import { show } from "@/actions/App/Http/Controllers/HomeController";
import { Product, Products } from "@/types/products";




// Product Card Component with discount
const ProductCard: React.FC<{
  product: Product;
  onFavoriteToggle?: (id: string) => void;
  onAddToCart?: (id: string) => void;
}> = ({ product, onFavoriteToggle, onAddToCart }) => {
                  const {appUrl} =usePage().props;
  return (
    <Link href={show(product.id)} prefetch>
    <div className="group relative flex flex-col h-full rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300">
      {/* Image container with aspect ratio */}
      <div className="relative w-full pb-[100%] bg-gray-50 overflow-hidden">
        <img
          src={`${appUrl}/storage/${product.image}`}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />



        {/* Action buttons */}
        <div className="absolute top-3 right-3">
          <button
            className="flex items-center justify-center w-8 h-8 mb-2 rounded-full bg-white bg-opacity-90 hover:bg-opacity-100 shadow-sm transition-all duration-200"
            aria-label="Add to favorites">
          </button>
        </div>

        {/* Quick actions overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex gap-2">
            <button className="flex items-center gap-1 py-2 px-3 bg-white text-gray-800 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-md">
              <Eye size={16} />
              <span>Quick View</span>
            </button>
          </div>
        </div>
      </div>

      {/* Product details */}
      <div className="flex flex-col p-4 flex-grow">
        <div className="mb-1">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {product.category.name}
          </span>
          <h3 className="text-sm font-medium text-gray-900 line-clamp-1 mt-1">
            {product.name}
          </h3>
        </div>

        {/* <div className="mt-1 mb-3">
          <StarRating rating={5} />
        </div> */}

        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto pt-3 flex items-end justify-between border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 line-through">
              ${product.price}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-bold text-lg text-gray-900">
                ${product.original_price}
              </span>
              {/* <span className="text-xs font-medium text-red-500">
                Save $
                {(product.originalPrice - product.discountPrice).toFixed(2)}
              </span> */}
            </div>
          </div>

          <button
            onClick={() => onAddToCart(product.id)}
            className={`flex items-center gap-1 py-2 px-3 rounded-lg transition-all duration-200 shadow-sm ${
              product.inCart
                ? "bg-green-50 text-green-600 border border-green-200"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            <ShoppingCart size={16} />
            <span className="text-xs font-medium">
              {product.inCart ? "Added" : "Add"}
            </span>
          </button>
        </div>
      </div>
    </div>
    </Link>
  );
};

// Main Carousel Component
const ProductListing = ({products}:{products:Products}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleProducts, setVisibleProducts] = useState(4);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Handle screen resize to adjust number of visible products
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setVisibleProducts(4);
      } else if (window.innerWidth >= 1024) {
        setVisibleProducts(3);
      } else if (window.innerWidth >= 768) {
        setVisibleProducts(2);
      } else {
        setVisibleProducts(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Navigation functions
  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev + 1 >= products.data.length - visibleProducts + 1 ? 0 : prev + 1
    );
  };

  const goToPrev = () => {
    setCurrentIndex((prev) =>
      prev - 1 < 0 ? Math.max(0, products.data.length - visibleProducts) : prev - 1
    );
  };

  // Toggle product as favorite






  // Auto scroll function
  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, products.data.length, visibleProducts]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <div className="inline-block px-3 py-1 bg-red-100 text-red-600 rounded-full text-xs font-semibold tracking-wide mb-2">
            SPECIAL OFFERS
          </div>
          <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Tag className="text-red-500" size={24} />
            <span className="relative">
              Spring Sale Collection
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-red-500 rounded-full"></span>
            </span>
          </h2>
          <p className="text-gray-500 mt-2">
            Exclusive deals on premium products. Limited time only.
          </p>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={goToPrev}
            className="p-3 rounded-full bg-white shadow-sm hover:shadow border border-gray-200 hover:border-gray-300 transition-all duration-200"
            aria-label="Previous products"
          >
            <ChevronLeft size={18} className="text-gray-700" />
          </button>
          <button
            onClick={goToNext}
            className="p-3 rounded-full bg-white shadow-sm hover:shadow border border-gray-200 hover:border-gray-300 transition-all duration-200"
            aria-label="Next products"
          >
            <ChevronRight size={18} className="text-gray-700" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden" ref={carouselRef}>
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${
              currentIndex * (100 / visibleProducts)
            }%)`,
          }}
        >
          {products.data.map((product) => (
            <div
              key={product.id}
              className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 flex-shrink-0 px-3"
            >
              <ProductCard
                product={product}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({
          length: Math.min(products.data.length - visibleProducts + 1, 8),
        }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === currentIndex
                ? "bg-red-500 w-6"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* View all button */}
      <div className="flex justify-center mt-8">
        <button className="px-6 py-2 border-2 border-gray-900 text-gray-900 font-medium rounded-lg hover:bg-gray-900 hover:text-white transition-colors duration-300">
          View All Sales
        </button>
      </div>
    </div>
  );
};

export default ProductListing;
