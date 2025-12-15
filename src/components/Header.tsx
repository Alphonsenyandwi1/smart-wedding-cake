import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-primary">The Bakeshop</Link>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            <Link to="/" className="text-gray-500 hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="text-gray-500 hover:text-primary transition-colors">About</Link>
            <Link to="/products" className="text-gray-500 hover:text-primary transition-colors">Product</Link>
            <Link to="/team" className="text-gray-500 hover:text-primary transition-colors">Team</Link>
            <Link to="/contact" className="text-gray-500 hover:text-primary transition-colors">Contact</Link>
          </nav>
          <div className="hidden md:block">
            <Button asChild>
                <Link to="/booking">Order Now</Link>
            </Button>
          </div>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col space-y-4 mt-8">
                    <Link to="/" className="text-gray-500 hover:text-primary transition-colors text-lg">Home</Link>
                    <Link to="/about" className="text-gray-500 hover:text-primary transition-colors text-lg">About</Link>
                    <Link to="/products" className="text-gray-500 hover:text-primary transition-colors text-lg">Product</Link>
                    <Link to="/team" className="text-gray-500 hover:text-primary transition-colors text-lg">Team</Link>
                    <Link to="/contact" className="text-gray-500 hover:text-primary transition-colors text-lg">Contact</Link>
                    <Button asChild className="mt-4">
                        <Link to="/booking">Order Now</Link>
                    </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
