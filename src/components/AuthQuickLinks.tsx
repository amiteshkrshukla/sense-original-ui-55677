import React from "react";
import { Link } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AuthQuickLinks() {
  const items = [
    {
      to: "/login",
      labelTop: "Login",
      labelBottom: "Access your account",
      Icon: LogIn,
    },
    {
      to: "/signup",
      labelTop: "Sign up",
      labelBottom: "Create an account",
      Icon: UserPlus,
    },
  ];

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map(({ to, labelTop, labelBottom, Icon }) => (
            <Link
              to={to}
              key={to}
              className={cn(
                "group flex items-center gap-3 rounded-xl border bg-card p-4",
                "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md",
              )}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <div className="font-medium">{labelTop}</div>
                <div className="text-xs text-muted-foreground">{labelBottom}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
