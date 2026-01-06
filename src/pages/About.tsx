import { Heart, Leaf, Sparkles, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import aboutHero from '@/assets/about-hero.jpg';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 md:pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-left">
              <span className="inline-flex items-center gap-2 bg-rose-light px-4 py-2 rounded-full mb-6">
                <Heart className="h-4 w-4 text-primary fill-primary" />
                <span className="text-sm font-medium">Our Story</span>
              </span>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl max-[376px]:text-3xl max-[321px]:text-2xl font-bold leading-tight mb-6 max-[426px]:mb-4">
                Crafting{' '}
                <span className="text-gradient-romantic">Romance</span>
                <br />
                One Candle at a Time
              </h1>
              <p className="text-lg max-[376px]:text-base text-muted-foreground leading-relaxed">
                Lumière was born from a simple belief: every moment of love deserves 
                to be illuminated. Our journey began in a small workshop where passion 
                for craftsmanship met the art of fragrance.
              </p>
            </div>

            <div className="relative animate-slide-right">
              <img
                src={aboutHero}
                alt="Artisan crafting candles"
                className="rounded-2xl shadow-romantic w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-background p-6 rounded-2xl shadow-card animate-float">
                <p className="font-heading text-3xl font-bold text-primary">5+</p>
                <p className="text-sm text-muted-foreground">Years of Love</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-soft">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              What Makes Us{' '}
              <span className="text-gradient-romantic">Special</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every Lumière candle is a labor of love, crafted with the finest 
              ingredients and utmost care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Leaf,
                title: 'Natural Ingredients',
                description: 'We use 100% natural soy wax and premium fragrance oils, free from harmful chemicals.',
              },
              {
                icon: Sparkles,
                title: 'Handcrafted',
                description: 'Each candle is poured by hand with love and attention to every detail.',
              },
              {
                icon: Heart,
                title: 'Made with Love',
                description: 'Our passion for romance shines through in every product we create.',
              },
              {
                icon: Users,
                title: 'Community First',
                description: 'We support local artisans and give back to causes close to our hearts.',
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="text-center p-8 bg-background rounded-2xl shadow-card hover-lift animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-rose-light rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              <div className="animate-fade-up">
                <h3 className="font-heading text-2xl font-bold mb-4">The Beginning</h3>
                <p className="text-muted-foreground leading-relaxed">
                  In 2019, our founder discovered the magic of candle making while searching 
                  for the perfect gift for her anniversary. Unable to find a candle that 
                  captured the essence of true romance, she decided to create her own. 
                  What started as a personal project soon became a passion.
                </p>
              </div>

              <div className="animate-fade-up" style={{ animationDelay: '100ms' }}>
                <h3 className="font-heading text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  At Lumière, we believe that love deserves to be celebrated every day, 
                  not just on Valentine's Day. Our mission is to help couples create 
                  beautiful, romantic moments through the gentle glow and enchanting 
                  fragrances of our handcrafted candles.
                </p>
              </div>

              <div className="animate-fade-up" style={{ animationDelay: '200ms' }}>
                <h3 className="font-heading text-2xl font-bold mb-4">Our Promise</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every candle that leaves our workshop carries our promise of quality, 
                  sustainability, and love. We use only the finest natural ingredients, 
                  eco-friendly packaging, and pour each candle with the care and attention 
                  it deserves. Because when it comes to love, only the best will do.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Quote */}
      <section className="py-20 bg-romantic">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="h-12 w-12 text-primary fill-primary mx-auto mb-8 animate-heart-beat" />
            <blockquote className="font-heading text-2xl md:text-3xl italic mb-8">
              "We don't just make candles. We create the backdrop for your love story."
            </blockquote>
            <p className="font-semibold">— The Lumière Team</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
