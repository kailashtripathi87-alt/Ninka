"use client"

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle2, ArrowLeft, Truck, CreditCard, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    if (step === 2) {
      // Logic for confirming order would go here
      setStep(3);
      clearCart();
    }
  };

  if (step === 3) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-lg">
        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-8">
          Thank you for your purchase. We've sent a confirmation email to {formData.email || 'your email'}. 
          Your order number is #CH-{Math.floor(Math.random() * 900000 + 100000)}.
        </p>
        <Link href="/">
          <Button className="bg-primary w-full h-12">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-3xl font-bold font-headline">Checkout</h1>
        <div className="flex items-center space-x-4">
          <div className={`flex items-center justify-center h-8 w-8 rounded-full text-sm font-bold ${step >= 1 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>1</div>
          <div className="h-px w-8 bg-muted" />
          <div className={`flex items-center justify-center h-8 w-8 rounded-full text-sm font-bold ${step >= 2 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>2</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          {step === 1 ? (
            <div className="space-y-6">
              <div className="flex items-center text-xl font-semibold mb-4">
                <Truck className="mr-2 h-6 w-6 text-primary" /> Shipping Information
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" name="fullName" placeholder="John Doe" value={formData.fullName} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleInputChange} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="address">Shipping Address</Label>
                  <Input id="address" name="address" placeholder="123 Main St" value={formData.address} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" placeholder="San Francisco" value={formData.city} onChange={handleInputChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input id="zip" name="zip" placeholder="94105" value={formData.zip} onChange={handleInputChange} />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center text-xl font-semibold mb-4">
                <CreditCard className="mr-2 h-6 w-6 text-primary" /> Payment Method
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input id="cardNumber" name="cardNumber" placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={handleInputChange} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input id="expiry" name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" name="cvv" placeholder="123" value={formData.cvv} onChange={handleInputChange} />
                  </div>
                </div>
              </div>
              <div className="bg-muted/30 p-4 rounded-lg border border-dashed text-sm text-muted-foreground">
                <p>Ship to: <strong>{formData.fullName}</strong> at <strong>{formData.address}, {formData.city} {formData.zip}</strong></p>
                <button className="text-primary font-medium mt-2 hover:underline" onClick={() => setStep(1)}>Edit shipping</button>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-8 border-t">
            {step === 2 && (
              <Button variant="ghost" onClick={() => setStep(1)}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shipping
              </Button>
            )}
            <div className="flex-1" />
            <Button className="bg-accent hover:bg-accent/90 px-12" onClick={handleNext}>
              {step === 1 ? 'Continue to Payment' : `Place Order ($${cartTotal.toFixed(2)})`}
            </Button>
          </div>
        </div>

        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-bold text-lg mb-4 flex items-center">
              <ShoppingBag className="mr-2 h-5 w-5 text-primary" /> Order Summary
            </h3>
            <div className="flex justify-between font-bold text-xl pt-4 border-t">
              <span>Total</span>
              <span className="text-primary">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}