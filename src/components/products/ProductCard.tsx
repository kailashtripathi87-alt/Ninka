"use client"

import Image from 'next/image';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your shopping cart.`,
    });
  };

  return (
    <Link href={`/product/${product.id}`}>
      <Card className="group overflow-hidden border-none shadow-sm transition-all duration-300 hover:shadow-md bg-white">
        <div className="relative aspect-square overflow-hidden bg-muted/20">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            data-ai-hint="product image"
          />
          <Button
            size="icon"
            className="absolute bottom-3 right-3 h-8 w-8 rounded-full bg-accent opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
            onClick={handleQuickAdd}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <CardContent className="p-4">
          <div className="mb-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">{product.category}</div>
          <h3 className="line-clamp-1 font-semibold text-lg font-headline">{product.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        </CardContent>
        <CardFooter className="px-4 pb-4 pt-0 flex justify-between items-center">
          <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
          {product.stock < 10 && product.stock > 0 && (
            <span className="text-[10px] font-bold text-destructive uppercase">Only {product.stock} left</span>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}