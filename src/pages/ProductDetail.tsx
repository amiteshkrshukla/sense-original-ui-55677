import React, { useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThreeDImage } from "@/components/ui/ThreeDImage";
import { Star, Truck, ShieldCheck, RotateCcw, Heart, Minus, Plus } from "lucide-react";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

const products = [
  { id: 1, title: "Premium Wireless Headphones - Noise Cancelling", category: "Electronics", price: 149, originalPrice: 199, rating: 4.5, reviews: 234, stock: 45, images: [product1, product1, product1, product1] },
  { id: 2, title: "Smart Watch - Fitness & Health Tracker", category: "Wearables", price: 299, originalPrice: 399, rating: 4.6, reviews: 310, stock: 18, images: [product2, product2, product2, product2] },
  { id: 3, title: "Designer Sunglasses - UV Protection", category: "Fashion", price: 89, originalPrice: 129, rating: 4.8, reviews: 120, stock: 76, images: [product3, product3, product3, product3] },
  { id: 4, title: "Leather Backpack - Premium Quality", category: "Bags", price: 179, originalPrice: 249, rating: 4.6, reviews: 143, stock: 12, images: [product4, product4, product4, product4] },
  { id: 5, title: "Stylish Sneakers - Comfort & Style", category: "Footwear", price: 119, originalPrice: 159, rating: 4.7, reviews: 342, stock: 33, images: [product5, product5, product5, product5] },
  { id: 6, title: "Portable Bluetooth Speaker", category: "Audio", price: 79, originalPrice: 99, rating: 4.7, reviews: 213, stock: 52, images: [product6, product6, product6, product6] },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = Number(id);
  const product = useMemo(() => products.find(p => p.id === productId) ?? products[0], [productId]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [qty, setQty] = useState(1);

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/" className="hover:underline">Home</Link>
        <span>/</span>
        <span>Product</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: Gallery */}
        <div>
          <ThreeDImage
            src={product.images[activeIndex]}
            alt={product.title}
            height={420}
            caption={undefined}
            description={undefined}
            bodyClassName="p-3"
            imageClassName="h-[420px] w-full object-cover rounded-xl"
            intensity={12}
          />

          <div className="mt-4 grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-xl overflow-hidden border ${idx === activeIndex ? "border-primary" : "border-border"}`}
                aria-label={`Preview ${idx + 1}`}
              >
                <img src={img} alt={`${product.title} ${idx + 1}`} className="aspect-square object-cover w-full h-full" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{product.category}</Badge>
              <Badge>Best Seller</Badge>
            </div>
            <Button variant="ghost" size="icon" aria-label="Add to wishlist">
              <Heart className="w-5 h-5" />
            </Button>
          </div>

          <h1 className="mt-3 text-2xl md:text-3xl font-semibold">{product.title}</h1>

          <div className="mt-2 flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span>{product.rating}</span>
            </div>
            <span className="text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-muted-foreground line-through">${product.originalPrice}</span>
                {discount > 0 && (
                  <Badge className="bg-red-500 text-white">Save {discount}%</Badge>
                )}
              </>
            )}
          </div>

          <div className="mt-3">
            <Badge variant="secondary" className="text-green-700 dark:text-green-300">{product.stock} in stock</Badge>
          </div>

          <p className="mt-4 text-muted-foreground">
            Premium sound quality with active noise cancellation. 30-hour battery life and comfortable fit.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <span>Quantity:</span>
            <div className="inline-flex items-center rounded-xl border">
              <Button variant="ghost" size="icon" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus className="w-4 h-4" />
              </Button>
              <span className="w-10 text-center">{qty}</span>
              <Button variant="ghost" size="icon" onClick={() => setQty(q => q + 1)} aria-label="Increase quantity">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button className="grow md:grow-0 md:min-w-[240px]"><span className="mr-2">🛒</span>Add to Cart</Button>
            <Button
              variant="secondary"
              onClick={() => navigate("/checkout", { state: { productId: product.id, qty } })}
            >
              Buy Now
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-primary mt-1" />
              <div>
                <div className="font-medium">Free Shipping</div>
                <div className="text-sm text-muted-foreground">On orders $50+</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-primary mt-1" />
              <div>
                <div className="font-medium">Secure Payment</div>
                <div className="text-sm text-muted-foreground">100% protected</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="w-5 h-5 text-primary mt-1" />
              <div>
                <div className="font-medium">Easy Returns</div>
                <div className="text-sm text-muted-foreground">30-day policy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
