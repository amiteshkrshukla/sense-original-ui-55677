import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const orders = [
  { id: "ORD-123456", date: "2025-10-15", total: 249.97, items: 3, status: "Delivered", tracking: "TRK123456789" },
  { id: "ORD-123455", date: "2025-10-12", total: 189.98, items: 2, status: "Shipped", tracking: "TRK123456788" },
  { id: "ORD-123454", date: "2025-10-08", total: 79.99, items: 1, status: "Processing" },
  { id: "ORD-123453", date: "2025-09-28", total: 459.96, items: 4, status: "Delivered", tracking: "TRK123456787" },
  { id: "ORD-123452", date: "2025-09-15", total: 169.98, items: 2, status: "Delivered", tracking: "TRK123456786" },
];

export default function AccountOrders() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">My Orders</h1>

      <div className="space-y-4">
        {orders.map((o) => (
          <div
            key={o.id}
            className="group relative flex items-start justify-between gap-4 p-4 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            onMouseMove={(e) => {
              const el = e.currentTarget as HTMLDivElement;
              const rect = el.getBoundingClientRect();
              el.style.setProperty("--x", `${e.clientX - rect.left}px`);
              el.style.setProperty("--y", `${e.clientY - rect.top}px`);
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(600px circle at var(--x,50%) var(--y,50%), hsl(var(--primary)/0.06), transparent 40%)",
              }}
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono">#{o.id}</span>
                <Badge variant={o.status === "Delivered" ? "secondary" : o.status === "Shipped" ? undefined : "destructive"}>
                  {o.status}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground mt-1">Ordered on {o.date}</div>
              {o.tracking && (
                <div className="text-sm text-muted-foreground">Tracking: {o.tracking}</div>
              )}
              <div className="mt-3 flex gap-2">
                <Button variant="secondary" size="sm">View Details</Button>
                {o.status === "Delivered" ? (
                  <Button size="sm">Leave Review</Button>
                ) : (
                  <Button size="sm">Track Order</Button>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold">${o.total.toFixed(2)}</div>
              <div className="text-sm text-muted-foreground">{o.items} items</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
