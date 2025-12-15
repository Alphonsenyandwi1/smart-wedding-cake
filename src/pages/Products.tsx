import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const products = [
    {
        category: 'Cakes',
        items: [
            {
                name: 'Chocolate Lava Cake',
                description: 'Decadent and rich, a chocolate lover\'s dream.',
                image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9202b167-9991-4099-a25a-b5c699798cb7/cake-image-89eo8i6-1765790598102.webp',
                price: '$8.50',
            },
            {
                name: 'Vanilla Cupcake',
                description: 'Classic vanilla cupcake with rainbow sprinkles.',
                image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9202b167-9991-4099-a25a-b5c699798cb7/cupcake-image-wo9tyg9-1765790622307.webp',
                price: '$4.00',
            },
        ]
    },
    {
        category: 'Pastries',
        items: [
            {
                name: 'French Macarons',
                description: 'A delightful assortment of vibrant and flavorful macarons.',
                image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9202b167-9991-4099-a25a-b5c699798cb7/pastry-image-v9r2gkr-1765790607892.webp',
                price: '$2.50 each',
            },
        ]
    },
    {
        category: 'Breads',
        items: [
            {
                name: 'Artisanal Sourdough',
                description: 'Crusty on the outside, soft and chewy on the inside.',
                image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/9202b167-9991-4099-a25a-b5c699798cb7/bread-image-ankzca4-1765790615045.webp',
                price: '$7.00',
            },
        ]
    }
];

const Products = () => {
  return (
    <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-center mb-12">Our Delicious Products</h1>
      {products.map(category => (
        <div key={category.category} className="mb-12">
          <h2 className="text-3xl font-bold mb-8">{category.category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.items.map(item => (
              <Card key={item.name} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0">
                  <img src={item.image} alt={item.name} className="w-full h-64 object-cover" />
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl font-bold mb-2">{item.name}</CardTitle>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex justify-between items-center">
                  <p className="text-lg font-semibold text-primary">{item.price}</p>
                  <Button asChild variant="secondary">
                    <Link to="/booking">Order Now</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;