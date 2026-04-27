"use client"

import { MOCK_USER } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Package, MapPin, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex items-center space-x-6 mb-12">
        <div className="h-24 w-24 rounded-full bg-primary flex items-center justify-center text-white text-3xl font-bold">
          {MOCK_USER.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h1 className="text-3xl font-bold font-headline">{MOCK_USER.name}</h1>
          <p className="text-muted-foreground">{MOCK_USER.email} • Member since {new Date(MOCK_USER.joined).toLocaleDateString()}</p>
        </div>
      </div>

      <Tabs defaultValue="orders">
        <TabsList className="w-full justify-start h-auto p-0 bg-transparent border-b space-x-8 mb-8">
          <TabsTrigger value="orders" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-0 py-4 bg-transparent shadow-none">
            <Package className="mr-2 h-4 w-4" /> Order History
          </TabsTrigger>
          <TabsTrigger value="profile" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-0 py-4 bg-transparent shadow-none">
            <User className="mr-2 h-4 w-4" /> Profile Details
          </TabsTrigger>
          <TabsTrigger value="addresses" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-0 py-4 bg-transparent shadow-none">
            <MapPin className="mr-2 h-4 w-4" /> Saved Addresses
          </TabsTrigger>
          <TabsTrigger value="settings" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-0 py-4 bg-transparent shadow-none">
            <Settings className="mr-2 h-4 w-4" /> Account Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          <div className="space-y-6">
            {[1, 2].map((i) => (
              <Card key={i}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Order #CH-{(892341 + i).toString()}</CardTitle>
                    <p className="text-sm text-muted-foreground">Placed on Oct {14 + i}, 2023</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">$349.99</p>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">Delivered</span>
                  </div>
                </CardHeader>
                <CardContent className="border-t pt-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 bg-muted rounded border" />
                    <div className="flex-1">
                      <p className="font-medium">Titan Pro Wireless Headphones</p>
                      <p className="text-sm text-muted-foreground">Quantity: 1</p>
                    </div>
                    <Button variant="outline" size="sm">Track Order</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="profile">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground font-medium">Full Name</p>
                  <p className="font-semibold">{MOCK_USER.name}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground font-medium">Email Address</p>
                  <p className="font-semibold">{MOCK_USER.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground font-medium">Phone Number</p>
                  <p className="font-semibold">+1 (555) 000-0000</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground font-medium">Preferred Currency</p>
                  <p className="font-semibold">USD ($)</p>
                </div>
              </div>
              <Button className="mt-4 bg-accent">Edit Profile</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="addresses">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-base flex items-center">
                  <div className="h-2 w-2 rounded-full bg-primary mr-2" /> Default Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{MOCK_USER.address}</p>
                <div className="flex space-x-3 mt-4">
                  <Button variant="ghost" size="sm" className="px-0">Edit</Button>
                  <Button variant="ghost" size="sm" className="px-0 text-destructive">Remove</Button>
                </div>
              </CardContent>
            </Card>
            <Button variant="outline" className="h-auto border-dashed flex flex-col items-center justify-center p-8 text-muted-foreground">
              <Plus className="h-8 w-8 mb-2" />
              Add New Address
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Plus(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}