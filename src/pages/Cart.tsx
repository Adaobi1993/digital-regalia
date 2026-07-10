import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingCart, 
  ArrowRight, 
  ArrowLeft,
  ShieldCheck,
  Zap,  
  Download,
  Tag,
  X
} from 'lucide-react';
import { Separator } from '../components/ui/separator';
import { Input } from '../components/ui/input';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount, discount, finalTotal, appliedCoupon, applyCoupon, removeCoupon } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
            <ShoppingCart className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Looks like you haven't added any digital products to your cart yet. 
            Start browsing our marketplace to find premium assets for your career.
          </p>
          <Button asChild size="lg" className="bg-primary text-white">
            <Link to="/shop">Explore Shop</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
          <p className="text-muted-foreground">You have {cartCount} items in your cart</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="hidden sm:grid grid-cols-4 gap-4 pb-4 border-b text-sm font-semibold text-muted-foreground">
              <div className="col-span-2">Product</div>
              <div className="text-center">Quantity</div>
              <div className="text-right">Price</div>
            </div>

            {cart.map((item) => (
              <div key={item.id} className="grid grid-cols-1 sm:grid-cols-4 gap-4 py-6 border-b items-center animate-in fade-in duration-500">
                <div className="col-span-1 sm:col-span-2 flex gap-4">
                  <div className="w-24 h-18 rounded-lg overflow-hidden border shrink-0 bg-white">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-1">
                      <Link to={`/product/${item.id}`} className="hover:text-accent transition-colors">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-muted-foreground uppercase">{item.category}</p>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-destructive hover:underline mt-2 flex items-center gap-1"
                    >
                      <Trash2 className="h-3 w-3" /> Remove
                    </button>
                  </div>
                </div>

                <div className="flex justify-center items-center gap-3">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8 rounded-full"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="font-medium w-6 text-center">{item.quantity}</span>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8 rounded-full"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>

                <div className="text-right font-bold text-lg text-primary">
                  ₦{(item.price * item.quantity).toLocaleString()}
                </div>
              </div>
            ))}

            <div className="pt-4">
              <Button variant="ghost" asChild className="text-muted-foreground hover:text-primary">
                <Link to="/shop">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping
                </Link>
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
             <div className="bg-card rounded-2xl border p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₦{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Discount</span>
                  <span className="text-green-600">-₦{discount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Transaction Fee</span>
                  <span>Free</span>
                </div>
                <Separator />
                <div className="flex justify-between items-end">
                  <span className="font-bold text-lg">Total</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-primary">₦{finalTotal.toLocaleString()}</span>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Includes VAT if applicable</p>
                  </div>
                </div>
              </div>
              
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg text-sm">
                  <div className="flex items-center gap-2 font-bold text-green-700">
                    <Tag className="h-4 w-4" />
                    <span>{appliedCoupon.code}</span>
                  </div>
                  <button onClick={removeCoupon} className="text-green-700 hover:text-destructive">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input 
                    placeholder="Enter coupon code" 
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <Button variant="outline" onClick={() => applyCoupon(couponCode)} className="px-6">Apply</Button>
                </div>
              )}

              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white font-bold mt-6" onClick={() => navigate('/checkout')}>
                Proceed to Checkout <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
                  <span>Secure checkout encrypted by SSL</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <Zap className="h-5 w-5 text-accent shrink-0" />
                  <span>Instant access to downloads after payment</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <Download className="h-5 w-5 text-accent shrink-0" />
                  <span>Lifetime product updates included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
