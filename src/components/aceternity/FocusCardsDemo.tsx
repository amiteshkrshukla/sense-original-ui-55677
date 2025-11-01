import React from "react";
import { FocusCards } from "@/components/ui/focus-cards";

export function FocusCardsDemo() {
  const cards = [
    {
      title: "Electronics",
      subtitle: "2,450+ items",
      src: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&h=800&q=80",
    },
    {
      title: "Fashion",
      subtitle: "3,200+ items",
      src: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&h=800&q=80",
    },
    {
      title: "Home & Living",
      subtitle: "1,800+ items",
      src: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&h=800&q=80",
    },
    {
      title: "Beauty",
      subtitle: "950+ items",
      src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&h=800&q=80",
    },
  ];

  return (
    <div className="px-4 md:px-8 lg:px-12">
      <FocusCards cards={cards} />
    </div>
  );
}
