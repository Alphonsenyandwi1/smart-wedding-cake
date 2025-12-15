import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const products = [
  { name: 'Chocolate Lava Cake', price: 8.50 },
  { name: 'Vanilla Cupcake', price: 4.00 },
  { name: 'French Macarons', price: 2.50 },
  { name: 'Artisanal Sourdough', price: 7.00 },
];

const Booking = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    product: products[0].name,
    quantity: 1,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    toast.success('Booking submitted successfully!');
    navigate('/booking-confirmation', { state: { bookingDetails: formData } });
  };

  return (
    <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">Book Your Treats</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" type="text" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={formData.email} onChange={handleChange} placeholder="john.doe@example.com" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="(123) 456-7890" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="product">Product</Label>
                    <select id="product" value={formData.product} onChange={handleChange} className="w-full p-2 border rounded-md">
                    {products.map(p => (
                        <option key={p.name} value={p.name}>{p.name}</option>
                    ))}
                    </select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input id="quantity" type="number" value={formData.quantity} onChange={handleChange} min="1" required />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="date">Pickup Date</Label>
                <Input id="date" type="date" value={formData.date} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Pickup Time</Label>
                <Input id="time" type="time" value={formData.time} onChange={handleChange} required />
              </div>
            </div>
            <Button type="submit" className="w-full" size="lg">Submit Booking</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Booking;