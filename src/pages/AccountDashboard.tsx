import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { HoverEffect } from "@/components/ui/card-hover-effect";

const recentOrders = [
  { id: "ORD-123456", date: "2025-10-15", total: 249.97, status: "Delivered" },
  { id: "ORD-123455", date: "2025-10-12", total: 189.98, status: "Shipped" },
  { id: "ORD-123454", date: "2025-10-08", total: 79.99, status: "Processing" },
];

export default function AccountDashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">My Account</h1>

      <HoverEffect
        items={[
          { title: "5", description: "Total Orders", link: "/account/orders" },
          { title: "12", description: "Wishlist Items" },
          { title: "3", description: "Saved Addresses" },
        ]}
        className="mb-6"
      />

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Recent Orders</CardTitle>
          <Link to="/account/orders" className="text-sm text-primary hover:underline">View All</Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((o) => (
              <div
                key={o.id}
                className="group relative flex items-center gap-4 p-3 rounded-lg border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                onMouseMove={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  const rect = el.getBoundingClientRect();
                  el.style.setProperty("--x", `${e.clientX - rect.left}px`);
                  el.style.setProperty("--y", `${e.clientY - rect.top}px`);
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(600px circle at var(--x,50%) var(--y,50%), hsl(var(--primary)/0.06), transparent 40%)",
                  }}
                />
                <div className="font-mono">#{o.id}</div>
                <div className="text-muted-foreground">{o.date}</div>
                <Badge className="ml-auto mr-4" variant={o.status === "Delivered" ? "secondary" : undefined}>{o.status}</Badge>
                <div className="w-24 text-right font-medium">${o.total.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
