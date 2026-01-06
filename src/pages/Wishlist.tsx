import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Trash2, ShoppingBag, Heart, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';

const Wishlist = () => {
    const { wishlistItems, removeFromWishlist, addToCart } = useCart();

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className="container mx-auto px-4 py-24 md:py-32">
                <h1 className="font-heading text-3xl md:text-4xl font-bold mb-8 text-center">Your Wishlist</h1>

                {wishlistItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
                        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-6">
                            <Heart className="h-10 w-10 text-muted-foreground" />
                        </div>
                        <h3 className="font-heading text-xl mb-2">Your wishlist is empty</h3>
                        <p className="text-muted-foreground mb-8">Save your favorite candles here to view them later.</p>
                        <Link to="/candles">
                            <Button variant="romantic">Browse Candles</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
                        {wishlistItems.map((item) => (
                            <div key={item.id} className="bg-card rounded-2xl overflow-hidden shadow-card group hover-lift">
                                <Link to={`/candles/${item.id}`} className="block relative aspect-square overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            removeFromWishlist(item.id);
                                        }}
                                        className="absolute top-4 right-4 p-2 bg-background/80 hover:bg-destructive hover:text-white rounded-full transition-colors z-10"
                                        title="Remove from wishlist"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </Link>

                                <div className="p-5">
                                    <div className="mb-4">
                                        <span className="text-xs uppercase tracking-wider text-muted-foreground">{item.category}</span>
                                        <Link to={`/candles/${item.id}`}>
                                            <h3 className="font-heading text-lg font-semibold mt-1 text-foreground hover:text-primary transition-colors">{item.name}</h3>
                                        </Link>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="text-xl font-heading font-bold text-primary">${item.price.toFixed(2)}</span>
                                            <span className="text-xs text-muted-foreground">{item.size}</span>
                                        </div>
                                    </div>

                                    <Button
                                        className="w-full"
                                        variant="soft"
                                        onClick={() => {
                                            addToCart(item);
                                            removeFromWishlist(item.id);
                                        }}
                                    >
                                        <ShoppingBag className="h-4 w-4 mr-2" />
                                        Move to Cart
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {wishlistItems.length > 0 && (
                    <div className="mt-12 text-center">
                        <Link to="/candles">
                            <Button variant="outline">
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Continue Shopping
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Wishlist;
