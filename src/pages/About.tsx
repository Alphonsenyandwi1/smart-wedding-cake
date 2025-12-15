const About = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-primary mb-8">About The Bakeshop</h1>
        <img src="/placeholder.svg" alt="Inside the bakeshop" className="w-full h-64 object-cover rounded-lg mb-8" />
        <div className="prose lg:prose-xl max-w-none">
          <p>
            Welcome to The Bakeshop, where our passion for baking is mixed into every recipe. Founded in 2015, our little corner of happiness has been serving the community with freshly baked goods made from locally-sourced, high-quality ingredients. We believe in the magic of traditional baking techniques while also embracing innovation to create unique and delicious treats for you.
          </p>
          <p>
            Our journey started with a simple dream: to create a warm and inviting space where people can enjoy the simple pleasure of a good pastry and a hot cup of coffee. From our signature sourdough bread to our decadent cakes and delicate macarons, everything is made from scratch daily by our talented team of bakers.
          </p>
          <p>
            We are more than just a bakery; we are a part of the community. We are committed to sustainability, supporting local farmers, and creating a welcoming environment for everyone who walks through our doors. Thank you for being a part of our story.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
