import { useLocation, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const BookingConfirmation = () => {
  const location = useLocation();
  const { bookingDetails } = location.state || {};

  if (!bookingDetails) {
    return (
        <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-2xl font-bold">No booking details found.</h1>
            <p className="mt-4">Please make a booking first.</p>
            <Button asChild className="mt-8">
                <Link to="/booking">Go to Booking</Link>
            </Button>
        </div>
    );
  }

  return (
    <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <Card className="max-w-2xl mx-auto text-center">
        <CardHeader className="items-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
          <CardTitle className="text-3xl font-bold">Booking Confirmed!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-lg">Thank you for your order, {bookingDetails.name}!</p>
          <p className="text-gray-600">A confirmation email has been sent to {bookingDetails.email}.</p>
          <div className="border-t pt-4 mt-4 space-y-2 text-left">
            <h3 className="font-semibold text-lg mb-2">Booking Summary:</h3>
            <p><strong>Product:</strong> {bookingDetails.product}</p>
            <p><strong>Quantity:</strong> {bookingDetails.quantity}</p>
            <p><strong>Pickup Date:</strong> {bookingDetails.date}</p>
            <p><strong>Pickup Time:</strong> {bookingDetails.time}</p>
          </div>
          <Button asChild className="mt-8">
            <Link to="/">Back to Home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingConfirmation;