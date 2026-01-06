import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Candles = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.scent.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-12 bg-soft">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto animate-fade-up">
            <h1 className="font-heading text-4xl md:text-5xl max-[426px]:text-3xl max-[321px]:text-2xl font-bold mb-6 max-[426px]:mb-4">
              Our{' '}
              <span className="text-gradient-romantic">Candle</span>
              {' '}Collection
            </h1>
            <p className="text-lg max-[321px]:text-base text-muted-foreground">
              Discover our handcrafted collection of romantic candles, 
              each designed to create the perfect ambiance for your special moments.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border sticky top-16 md:top-20 bg-background/95 backdrop-blur-sm z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search candles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-secondary border-border"
              />
            </div>

            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
              <Filter className="h-4 w-4 text-muted-foreground hidden md:block" />
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category || (!selectedCategory && category === 'All') ? 'default' : 'soft'}
                  size="sm"
                  onClick={() => setSelectedCategory(category === 'All' ? null : category)}
                  className="whitespace-nowrap"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No candles found matching your criteria.</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <>
              <p className="text-muted-foreground mb-8">
                Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'candle' : 'candles'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fade-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-12 bg-romantic">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Valentine's Day Special
            </h3>
            <p className="text-muted-foreground mb-6">
              Buy 3 or more candles and get 15% off your entire order!
            </p>
            <p className="text-sm text-primary font-semibold">
              Use code: LOVE15 at checkout
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Candles;
