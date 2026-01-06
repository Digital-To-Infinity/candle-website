import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

const CartDrawer = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="font-heading text-lg mb-2">Your cart is empty</h3>
        <p className="text-muted-foreground text-sm">Add some beautiful candles to get started</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex gap-4 p-3 bg-card rounded-lg shadow-card animate-fade-in">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-md"
            />
            <div className="flex-1">
              <h4 className="font-heading font-medium text-sm">{item.name}</h4>
              <p className="text-muted-foreground text-xs">{item.size}</p>
              <p className="text-primary font-semibold">${item.price.toFixed(2)}</p>
              <div className="flex items-center gap-2 mt-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  <Plus className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 ml-auto text-destructive"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-4 space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-heading text-lg">Total</span>
          <span className="font-heading text-xl text-primary">${cartTotal.toFixed(2)}</span>
        </div>
        <Button variant="romantic" className="w-full" size="lg">
          Checkout
        </Button>
      </div>
    </div>
  );
};

export default CartDrawer;
