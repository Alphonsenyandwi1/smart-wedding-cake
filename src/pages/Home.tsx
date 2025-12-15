import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const featuredProducts = [
  {
    name: 'Chocolate Lava Cake',
    description: 'Decadent and rich, a chocolate lover\'s dream.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9202b167-9991-4099-a25a-b5c699798cb7/cake-image-89eo8i6-1765790598102.webp',
    price: '$8.50',
  },
  {
    name: 'French Macarons',
    description: 'A delightful assortment of vibrant and flavorful macarons.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9202b167-9991-4099-a25a-b5c699798cb7/pastry-image-v9r2gkr-1765790607892.webp',
    price: '$2.50 each',
  },
  {
    name: 'Artisanal Sourdough',
    description: 'Crusty on the outside, soft and chewy on the inside.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9202b167-9991-4099-a25a-b5c699798cb7/bread-image-ankzca4-1765790615045.webp',
    price: '$7.00',
  },
];

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section
        className="relative h-[60vh] bg-cover bg-center flex items-center justify-center text-white text-center"
        style={{ backgroundImage: `url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/9202b167-9991-4099-a25a-b5c699798cb7/hero-background-wb96wx1-1765790590456.webp')` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to The Bakeshop</h1>
          <p className="text-lg md:text-2xl mb-8">Freshly baked goods, made with love.</p>
          <Button asChild size="lg">
            <Link to="/products">Explore Our Products</Link>
          </Button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.name} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0">
                  <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl font-bold mb-2">{product.name}</CardTitle>
                  <p className="text-gray-600">{product.description}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex justify-between items-center">
                  <p className="text-lg font-semibold text-primary">{product.price}</p>
                  <Button asChild variant="secondary">
                    <Link to="/booking">Order Now</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

       {/* Call to Action Section */}
       <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to taste the difference?</h2>
          <p className="text-lg mb-8">Book your custom order or visit us today!</p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/booking">Make a Booking</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;