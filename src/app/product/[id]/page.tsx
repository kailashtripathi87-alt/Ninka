"use client"

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronLeft, ShoppingCart, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from '@/hooks/use-toast';

export default function ProductPage() {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link href="/">
          <Button variant="link" className="mt-4">Back to Catalog</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} added to your cart.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <Link href="/" className="mb-6 inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary">
        <ChevronLeft className="mr-1 h-4 w-4" /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-white shadow-sm">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-contain p-8"
              priority
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded-lg bg-white border cursor-pointer hover:border-primary transition-colors">
                <Image src={product.images[0]} alt="" fill className="object-contain p-2 opacity-50" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <Badge variant="secondary" className="w-fit mb-4">{product.category}</Badge>
          <h1 className="text-3xl font-bold font-headline mb-2">{product.name}</h1>
          <div className="text-2xl font-bold text-primary mb-6">${product.price.toFixed(2)}</div>
          
          <p className="text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center space-x-4 mb-8">
            <div className="flex items-center border rounded-md">
              <button 
                className="px-4 py-2 hover:bg-muted"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >-</button>
              <span className="px-4 font-medium">{quantity}</span>
              <button 
                className="px-4 py-2 hover:bg-muted"
                onClick={() => setQuantity(quantity + 1)}
              >+</button>
            </div>
            <Button className="flex-1 bg-accent hover:bg-accent/90" size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t pt-8 text-sm">
            <div className="flex items-center text-muted-foreground">
              <Truck className="mr-2 h-5 w-5 text-primary" />
              Free Delivery
            </div>
            <div className="flex items-center text-muted-foreground">
              <ShieldCheck className="mr-2 h-5 w-5 text-primary" />
              2 Year Warranty
            </div>
            <div className="flex items-center text-muted-foreground">
              <RefreshCw className="mr-2 h-5 w-5 text-primary" />
              30-Day Returns
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <Tabs defaultValue="features">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent space-x-8">
            <TabsTrigger value="features" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 py-4 bg-transparent shadow-none">Key Features</TabsTrigger>
            <TabsTrigger value="specs" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 py-4 bg-transparent shadow-none">Specifications</TabsTrigger>
          </TabsList>
          <TabsContent value="features" className="pt-8">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-center space-x-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="specs" className="pt-8">
            <div className="max-w-md">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="flex justify-between py-2 border-b last:border-0">
                  <span className="text-muted-foreground font-medium">{key}</span>
                  <span className="font-semibold">{val}</span>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}