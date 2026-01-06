import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Trash2, ShoppingBag, Heart } from 'lucide-react';

const WishlistDrawer = () => {
  const { wishlistItems, removeFromWishlist, addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <Heart className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="font-heading text-lg mb-2">Your wishlist is empty</h3>
        <p className="text-muted-foreground text-sm">Save your favorite candles here</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {wishlistItems.map((item) => (
          <div key={item.id} className="flex gap-4 p-3 bg-card rounded-lg shadow-card animate-fade-in">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-md"
            />
            <div className="flex-1">
              <h4 className="font-heading font-medium text-sm">{item.name}</h4>
              <p className="text-muted-foreground text-xs">{item.scent}</p>
              <p className="text-primary font-semibold">${item.price.toFixed(2)}</p>
              <div className="flex gap-2 mt-2">
                <Button
                  variant="soft"
                  size="sm"
                  className="flex-1 text-xs"
                  onClick={() => {
                    addToCart(item);
                    removeFromWishlist(item.id);
                  }}
                >
                  <ShoppingBag className="h-3 w-3 mr-1" />
                  Add to Cart
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive"
                  onClick={() => removeFromWishlist(item.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistDrawer;
