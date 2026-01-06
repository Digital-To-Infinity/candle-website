import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Star, Sparkles, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import heroImage from '@/assets/hero-candles.jpg';

const Index = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Romantic candles with roses"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            {/* Valentine Badge */}
            <div className="inline-flex items-center gap-2 bg-rose-light/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-up">
              <Heart className="h-4 w-4 text-primary fill-primary animate-heart-beat" />
              <span className="text-sm font-medium">Valentine's Day Collection 2024</span>
            </div>

            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl max-[376px]:text-3xl max-[321px]:text-2xl font-bold leading-tight mb-6 max-[376px]:mb-2 animate-fade-up" style={{ animationDelay: '100ms' }}>
              Light Up Your{' '}
              <span className="text-gradient-romantic">Romance</span>
            </h1>

            <p className="text-lg md:text-xl max-[376px]:text-base text-muted-foreground leading-relaxed mb-8 animate-fade-up" style={{ animationDelay: '200ms' }}>
              Handcrafted with love, our romantic candle collection sets the perfect
              ambiance for unforgettable Valentine's moments. Each candle tells a
              story of passion and devotion.
            </p>

            <div className="flex flex-col sm:flex-row sm:w-full gap-4 animate-fade-up" style={{ animationDelay: '300ms' }}>
              <Link to="/candles">
                <Button variant="hero" size="xl" className='w-full'>
                  Shop Collection
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="xl" className='w-full'>
                  Our Story
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12 animate-fade-up" style={{ animationDelay: '400ms' }}>
              <div>
                <p className="font-heading text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Unique Scents</p>
              </div>
              <div>
                <p className="font-heading text-3xl font-bold text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Happy Couples</p>
              </div>
              <div>
                <p className="font-heading text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Natural Wax</p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Hearts */}
        <div className="absolute right-10 top-1/3 animate-float hidden lg:block">
          <Heart className="h-8 w-8 text-primary/30 fill-primary/30" />
        </div>
        <div className="absolute right-32 top-1/2 animate-float-slow hidden lg:block" style={{ animationDelay: '1s' }}>
          <Heart className="h-6 w-6 text-rose/40 fill-rose/40" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-soft">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Handcrafted with Love',
                description: 'Each candle is carefully made by our artisans using traditional techniques.',
              },
              {
                icon: Gift,
                title: 'Perfect Gift',
                description: 'Beautifully packaged and ready to gift to your special someone.',
              },
              {
                icon: Star,
                title: 'Premium Quality',
                description: '100% natural soy wax with premium fragrance oils for a clean burn.',
              },
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="text-center p-8 bg-background rounded-2xl shadow-card hover-lift animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-rose-light rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl max-[376px]:text-2xl max-[321px]:text-xl font-bold mb-4 max-[376px]:mb-2">
              Best Sellers for{' '}
              <span className="text-gradient-romantic">Valentine's</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto max-[376px]:text-base max-[321px]:text-sm">
              Discover our most loved romantic candles, perfect for creating
              intimate moments with your special someone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/candles">
              <Button variant="outline" size="lg">
                View All Candles
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Valentine CTA Section */}
      <section className="py-20 bg-romantic relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-primary fill-primary"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 30 + 10}px`,
                height: `${Math.random() * 30 + 10}px`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="h-12 w-12 text-primary mx-auto mb-6 animate-heart-beat fill-primary" />
            <h2 className="font-heading text-3xl md:text-5xl max-[321px]:text-2xl font-bold mb-6 max-[320px]:mb-4">
              Make This Valentine's Day Unforgettable
            </h2>
            <p className="text-lg max-[320px]:text-base text-muted-foreground mb-8 max-[320px]:mb-4 max-w-xl mx-auto">
              Order before February 10th for guaranteed delivery.
              Free gift wrapping on all orders over $50.
            </p>
            <Link to="/candles">
              <Button variant="hero" size="xl">
                Shop Now
                <Heart className="h-5 w-5 ml-2 fill-current" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Love Stories
            </h2>
            <p className="text-muted-foreground">What our customers say about us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah & James',
                text: 'The Rose Petal Dreams candle made our anniversary dinner absolutely magical. The scent is heavenly!',
                rating: 5,
              },
              {
                name: 'Emily',
                text: 'I bought the Valentine collection for my partner and they were thrilled. The packaging was beautiful too!',
                rating: 5,
              },
              {
                name: 'Michael & Lisa',
                text: 'We burn Lumière candles every date night. They set the perfect romantic mood every single time.',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="bg-card p-8 rounded-2xl shadow-card hover-lift animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                <p className="font-heading font-semibold">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
