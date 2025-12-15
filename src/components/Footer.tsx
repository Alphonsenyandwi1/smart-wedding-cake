const Footer = () => {
    return (
      <footer className="bg-gray-100 border-t">
        <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-center text-gray-500">&copy; {new Date().getFullYear()} The Bakeshop. All rights reserved.</p>
            <div className="flex space-x-4">
                <a href="#" className="text-gray-500 hover:text-primary">Facebook</a>
                <a href="#" className="text-gray-500 hover:text-primary">Instagram</a>
                <a href="#" className="text-gray-500 hover:text-primary">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;