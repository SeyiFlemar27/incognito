import React from 'react';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/cn';

const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, closeCart, removeFromCart, updateQuantity, cartTotal } = useStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={cn(
          'fixed inset-0 bg-charcoal/20 backdrop-blur-sm z-50 transition-opacity duration-300',
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className={cn(
        'fixed top-0 right-0 h-full w-full max-w-md bg-cream z-50 shadow-2xl transition-transform duration-500 ease-out',
        isCartOpen ? 'translate-x-0' : 'translate-x-full'
      )}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-grey-muted/30">
            <h2 className="text-lg font-light tracking-[0.2em] uppercase">Your Bag</h2>
            <button 
              onClick={closeCart}
              className="text-grey-cool hover:text-charcoal transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <svg className="w-16 h-16 text-grey-muted mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <p className="text-grey-cool font-light tracking-wide mb-2">Your bag is empty</p>
                <p className="text-grey-light text-sm font-light">Move in silence. Shop mindfully.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item, index) => (
                  <div 
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    className="flex gap-4 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-24 h-32 bg-sand rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-light tracking-wide text-charcoal">{item.product.name}</h3>
                        <p className="text-sm text-grey-cool font-light mt-1">
                          {item.size} / {item.color}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-grey-muted/50 rounded-full">
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-grey-cool hover:text-charcoal transition-colors"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                            </svg>
                          </button>
                          <span className="w-8 text-center text-sm font-light">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-grey-cool hover:text-charcoal transition-colors"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </div>
                        <span className="text-sm font-light tracking-wide">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                      className="text-grey-light hover:text-charcoal transition-colors self-start"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-grey-muted/30 p-6 space-y-4">
              {/* Promo Code */}
              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 px-4 py-3 bg-transparent border border-grey-muted/50 rounded-full text-sm font-light tracking-wide placeholder:text-grey-light focus:outline-none focus:border-charcoal transition-colors"
                />
                <button className="px-6 py-3 border border-charcoal rounded-full text-sm font-light tracking-wide hover:bg-charcoal hover:text-white transition-all duration-300">
                  Apply
                </button>
              </div>

              {/* Gift Wrap */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="w-5 h-5 border border-grey-muted/50 rounded flex items-center justify-center group-hover:border-charcoal transition-colors">
                  <input type="checkbox" className="sr-only peer" />
                  <svg className="w-3 h-3 text-charcoal opacity-0 peer-checked:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z" />
                  </svg>
                </div>
                <span className="text-sm font-light text-grey-cool group-hover:text-charcoal transition-colors">
                  Gift wrap (+$15)
                </span>
              </label>

              {/* Subtotal */}
              <div className="flex items-center justify-between pt-4 border-t border-grey-muted/30">
                <span className="font-light tracking-wide">Subtotal</span>
                <span className="text-lg font-light tracking-wide">{formatPrice(cartTotal)}</span>
              </div>

              <p className="text-xs text-grey-light font-light text-center">
                Shipping and taxes calculated at checkout
              </p>

              {/* Checkout Button */}
              <button className="w-full py-4 bg-charcoal text-white rounded-full text-sm font-light tracking-[0.2em] uppercase magnetic-btn hover:bg-charcoal-soft transition-colors">
                Proceed to Checkout
              </button>

              {/* Express Checkout */}
              <div className="flex gap-2">
                <button className="flex-1 py-3 bg-black text-white rounded-full text-xs font-light flex items-center justify-center gap-2 hover:bg-charcoal-soft transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  Pay
                </button>
                <button className="flex-1 py-3 bg-[#FFC439] text-[#003087] rounded-full text-xs font-medium flex items-center justify-center hover:opacity-90 transition-opacity">
                  PayPal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
