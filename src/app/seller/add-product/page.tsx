"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, ArrowLeft, Loader2, Save } from 'lucide-react';
import Link from 'next/link';
import { generateProductDescription } from '@/ai/flows/generate-product-description-flow';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState({
    name: '',
    price: '',
    category: '',
    keywords: '',
    features: '',
    description: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setProductData({ ...productData, [e.target.name]: e.target.value });
  };

  const handleGenerateAI = async () => {
    if (!productData.name || !productData.keywords || !productData.features) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please provide product name, keywords, and features to use the AI tool.",
      });
      return;
    }

    setLoading(true);
    try {
      const result = await generateProductDescription({
        productName: productData.name,
        keywords: productData.keywords.split(',').map(k => k.trim()),
        features: productData.features.split('\n').map(f => f.trim()),
      });
      setProductData({ ...productData, description: result.description });
      toast({
        title: "Success",
        description: "AI description generated successfully!",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Generation Failed",
        description: "Could not generate description. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    toast({
      title: "Product Saved",
      description: "Listing has been successfully added to your catalog.",
    });
    router.push('/seller/dashboard');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Link href="/seller/dashboard" className="mb-6 inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="mr-1 h-4 w-4" /> Back to Dashboard
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Add New Product</h1>
        <p className="text-muted-foreground">Fill in the details below to create your listing.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" name="name" placeholder="e.g. UltraPod Wireless" value={productData.name} onChange={handleInputChange} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input id="price" name="price" type="number" placeholder="99.99" value={productData.price} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input id="category" name="category" placeholder="e.g. Audio" value={productData.category} onChange={handleInputChange} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20 bg-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center text-accent">
                <Sparkles className="mr-2 h-5 w-5" /> AI Description Tool
              </CardTitle>
              <CardDescription>Automatically generate your product copy.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords (comma separated)</Label>
                <Input id="keywords" name="keywords" placeholder="durable, waterproof, portable" value={productData.keywords} onChange={handleInputChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="features">Features (one per line)</Label>
                <Textarea id="features" name="features" placeholder="made from recycled materials&#10;long battery life" className="min-h-[100px]" value={productData.features} onChange={handleInputChange} />
              </div>
              <Button 
                variant="secondary" 
                className="w-full bg-accent text-white hover:bg-accent/90" 
                onClick={handleGenerateAI}
                disabled={loading}
              >
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Generate Description
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Product Description</CardTitle>
              <CardDescription>The main content for your product page.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col h-[calc(100%-110px)]">
              <Textarea 
                id="description" 
                name="description" 
                className="flex-1 min-h-[300px] leading-relaxed" 
                placeholder="Write your product description here or use the AI tool..." 
                value={productData.description}
                onChange={handleInputChange}
              />
              <div className="mt-6">
                <Button className="w-full h-12 text-lg" onClick={handleSave}>
                  <Save className="mr-2 h-5 w-5" /> Save Listing
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}