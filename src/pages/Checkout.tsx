import React, { useMemo } from "react";
import { useLocation, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

const products = [
  { id: 1, title: "Premium Wireless Headphones - Noise Cancelling", price: 79.99, image: product1 },
  { id: 2, title: "Smart Watch - Fitness & Health Tracker", price: 299.0, image: product2 },
  { id: 3, title: "Designer Sunglasses - UV Protection", price: 89.0, image: product3 },
  { id: 4, title: "Leather Backpack - Premium Quality", price: 179.0, image: product4 },
  { id: 5, title: "Stylish Sneakers - Comfort & Style", price: 119.0, image: product5 },
  { id: 6, title: "Portable Bluetooth Speaker", price: 79.0, image: product6 },
];

type LocationState = { productId?: number; qty?: number } | null;

export default function Checkout() {
  const location = useLocation();
  const state = (location.state as LocationState) ?? null;

  const product = useMemo(() => products.find(p => p.id === (state?.productId ?? 1)) ?? products[0], [state]);
  const qty = state?.qty && state.qty > 0 ? state.qty : 1;

  const subtotal = +(product.price * qty).toFixed(2);
  const shipping = 0;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Shipping Address</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="fullname">Full Name</Label>
                <Input id="fullname" placeholder="John Doe" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="1234 Main St" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="City" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="state">State</Label>
                  <Input id="state" placeholder="State" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input id="zip" placeholder="12345" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Payment Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="card">Card Number</Label>
                <Input id="card" placeholder="1234 5678 9012 3456" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input id="expiry" placeholder="MM/YY" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input id="cvv" placeholder="123" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="nameoncard">Name on Card</Label>
                  <Input id="nameoncard" placeholder="John Doe" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-base">Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-4">
                <img src={product.image} alt={product.title} className="w-12 h-12 rounded-md object-cover" />
                <div className="text-sm">
                  <div className="line-clamp-2">{product.title}</div>
                  <div className="text-muted-foreground">Qty: {qty}</div>
                </div>
                <div className="ml-auto text-sm font-medium">${subtotal.toFixed(2)}</div>
              </div>

              <Separator className="my-2" />

              <div className="flex items-center text-sm py-1">
                <span>Subtotal</span>
                <span className="ml-auto">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center text-sm py-1">
                <span>Shipping</span>
                <span className="ml-auto">FREE</span>
              </div>
              <div className="flex items-center text-sm py-1">
                <span>Tax</span>
                <span className="ml-auto">${tax.toFixed(2)}</span>
              </div>

              <Separator className="my-2" />

              <div className="flex items-center py-2 font-semibold">
                <span>Total</span>
                <span className="ml-auto">${total.toFixed(2)}</span>
              </div>

              <Button className="w-full mt-2">Place Order</Button>

              <div className="text-center mt-3">
                <Link to="/" className="text-sm text-primary hover:underline">Continue Shopping</Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
