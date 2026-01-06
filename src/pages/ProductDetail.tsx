import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowLeft, Sparkles, Clock, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addToCart, addToWishlist, isInWishlist, removeFromWishlist } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="font-heading text-4xl text-foreground mb-4">Product Not Found</h1>
          <Link to="/candles">
            <Button variant="romantic">Back to Candles</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast.info(`${product.name} removed from wishlist`);
    } else {
      addToWishlist(product);
      toast.success(`${product.name} added to wishlist`);
    }
  };

  // Get random related products
  const relatedProducts = products
    .filter(p => p.id !== product.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 mb-8">
          <Link
            to="/candles"
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Candles
          </Link>
        </div>

        {/* Product Section */}
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Image Section */}
            <div className="animate-fade-up">
              <div className="relative rounded-3xl overflow-hidden shadow-elegant">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />

                {/* Wishlist Button */}
                <button
                  onClick={handleWishlistToggle}
                  className={`absolute top-6 max-[376px]:top-2 right-6 max-[376px]:right-2 p-3 max-[376px]:p-2.5 rounded-full backdrop-blur-sm transition-all duration-300 ${isInWishlist(product.id)
                      ? 'bg-primary text-primary-foreground shadow-glow'
                      : 'bg-background/80 text-foreground hover:bg-primary hover:text-primary-foreground'
                    }`}
                >
                  <Heart className={`h-6 max-[376px]:h-4 w-6 max-[376px]:w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                </button>

                {/* Category Badge */}
                <div className="flex items-center justify-center absolute top-6 max-[376px]:top-2 left-6 max-[376px]:left-2 px-4 max-[376px]:px-3 py-2 max-[376px]:py-1 rounded-full bg-background/80 backdrop-blur-sm">
                  <span className="text-sm font-medium text-primary">{product.category}</span>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Valentine's Collection
              </span>

              <h1 className="font-heading text-4xl md:text-5xl max-[376px]:text-3xl font-bold text-foreground mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-heading font-bold text-primary">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-muted-foreground">|</span>
                <span className="text-muted-foreground">{product.size}</span>
              </div>

              <p className="text-lg max-[376px]:text-base text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 max-[376px]:px-2 max-[321px]:px-1 rounded-xl bg-secondary/50">
                  <Sparkles className="h-6 w-6 text-accent mx-auto mb-2" />
                  <span className="text-sm max-[321px]:text-xs text-muted-foreground">Hand-poured</span>
                </div>
                <div className="text-center p-4 max-[376px]:px-2 max-[321px]:px-1 rounded-xl bg-secondary/50">
                  <Clock className="h-6 w-6 text-accent mx-auto mb-2" />
                  <span className="text-sm max-[321px]:text-xs text-muted-foreground">50+ Hours</span>
                </div>
                <div className="text-center p-4 max-[376px]:px-2 max-[321px]:px-1 rounded-xl bg-secondary/50">
                  <Flame className="h-6 w-6 text-accent mx-auto mb-2" />
                  <span className="text-sm max-[321px]:text-xs text-muted-foreground">Clean Burn</span>
                </div>
              </div>

              {/* Scent Info */}
              <div className="p-6 rounded-2xl bg-gradient-subtle border border-border mb-8">
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  Scent Profile
                </h3>
                <p className="text-muted-foreground">{product.scent}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <Button
                  variant="romantic"
                  size="lg"
                  className="flex-1 text-lg py-6"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="soft"
                  size="lg"
                  className="px-6"
                  onClick={handleWishlistToggle}
                >
                  <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? 'fill-current text-primary' : ''}`} />
                </Button>
              </div>

              {/* Shipping Info */}
              <p className="text-sm text-muted-foreground text-center mt-6">
                ✨ Free shipping on orders over $50 • Ships within 2-3 business days
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="container mx-auto px-4 mt-24">
            <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">
              You May Also Love
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct, index) => (
                <Link
                  key={relatedProduct.id}
                  to={`/candles/${relatedProduct.id}`}
                  className="group animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-card rounded-2xl overflow-hidden shadow-card hover-lift">
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {relatedProduct.name}
                      </h3>
                      <span className="text-xl font-heading font-bold text-primary">
                        ${relatedProduct.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
