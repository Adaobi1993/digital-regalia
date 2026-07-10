import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { 
  CheckCircle2, 
  CreditCard, 
  ArrowRight, 
  ArrowLeft,
  Lock,
  Download,
  Wallet,
  Building,
  Smartphone
} from 'lucide-react';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';

const steps = ['Details', 'Payment', 'Complete'];

const Checkout = () => {
  const { cart, cartTotal, discount, finalTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'paystack' | 'flutterwave'>('paystack');
  const [formData, setFormData] = useState({
    firstName: user?.name.split(' ')[0] || '',
    lastName: user?.name.split(' ')[1] || '',
    email: user?.email || '',
    phone: '',
  });

  if (cart.length === 0 && currentStep !== 2) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <Button asChild><Link to="/shop">Back to Shop</Link></Button>
        </div>
      </Layout>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleNext = () => {
    if (currentStep === 0) {
      if (!formData.firstName || !formData.lastName || !formData.email) {
        toast.error('Please fill in all required fields');
        return;
      }
    }
    setCurrentStep(currentStep + 1);
  };

  const handleProcessPayment = () => {
    const loadingToast = toast.loading(`Connecting to ${paymentMethod === 'paystack' ? 'Paystack' : 'Flutterwave'}...`);
    
    // Simulate payment process
    setTimeout(() => {
      toast.dismiss(loadingToast);
      toast.success('Payment successful!');
      setCurrentStep(2);
      // In a real app, we would save the order here
    }, 2000);
  };

  const handleFinish = () => {
    clearCart();
    navigate('/');
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2 z-0" />
          <div 
            className="absolute top-1/2 left-0 h-0.5 bg-accent -translate-y-1/2 z-0 transition-all duration-500" 
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          />
          {steps.map((step, i) => (
            <div key={step} className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors border-2 ${
                currentStep >= i ? 'bg-accent border-accent text-accent-foreground' : 'bg-background border-muted text-muted-foreground'
              }`}>
                {currentStep > i ? <CheckCircle2 className="h-6 w-6" /> : i + 1}
              </div>
              <span className={`text-sm mt-2 font-medium ${currentStep >= i ? 'text-primary' : 'text-muted-foreground'}`}>
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 0 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-500">
                <div className="bg-card rounded-2xl border p-8">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Building className="h-6 w-6 text-accent" /> Customer Information
                  </h2>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" />
                      <p className="text-[10px] text-muted-foreground">Downloads will be sent to this email.</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number (Optional)</Label>
                      <Input id="phone" value={formData.phone} onChange={handleInputChange} placeholder="+234..." />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <Button variant="ghost" asChild>
                    <Link to="/cart"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Cart</Link>
                  </Button>
                  <Button size="lg" onClick={handleNext} className="bg-primary text-white">
                    Continue to Payment <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-500">
                <div className="bg-card rounded-2xl border p-8">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <CreditCard className="h-6 w-6 text-accent" /> Payment Method
                  </h2>
                  <div className="space-y-4">
                    <div 
                      className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        paymentMethod === 'paystack' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'
                      }`}
                      onClick={() => setPaymentMethod('paystack')}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border p-2">
                           <Smartphone className="text-blue-500" />
                        </div>
                        <div>
                          <p className="font-bold">Paystack</p>
                          <p className="text-xs text-muted-foreground">Pay with Card, Bank Transfer, or USSD</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        paymentMethod === 'paystack' ? 'border-primary' : 'border-muted'
                      }`}>
                        {paymentMethod === 'paystack' && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                      </div>
                    </div>

                    <div 
                      className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        paymentMethod === 'flutterwave' ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'
                      }`}
                      onClick={() => setPaymentMethod('flutterwave')}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border p-2">
                           <Wallet className="text-orange-500" />
                        </div>
                        <div>
                          <p className="font-bold">Flutterwave</p>
                          <p className="text-xs text-muted-foreground">Secure payment via Flutterwave gateway</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        paymentMethod === 'flutterwave' ? 'border-primary' : 'border-muted'
                      }`}>
                        {paymentMethod === 'flutterwave' && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-3 p-4 bg-muted/50 rounded-xl border border-dashed border-muted-foreground/30">
                    <Lock className="h-5 w-5 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">
                      Your transaction is secured by industrial-grade 256-bit encryption. 
                      Queen Digital Hub does not store your card details.
                    </p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <Button variant="ghost" onClick={() => setCurrentStep(0)}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Details
                  </Button>
                  <Button size="lg" onClick={handleProcessPayment} className="bg-primary text-white">
                    Pay ₦{finalTotal.toLocaleString()}
                  </Button>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-8 animate-in zoom-in duration-500">
                <div className="bg-card rounded-2xl border p-12 text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 mb-8">
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                  </div>
                  <h2 className="text-4xl font-bold text-primary mb-4">Payment Successful!</h2>
                  <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                    Thank you for your purchase. We've sent a confirmation email to <span className="font-bold text-foreground">{formData.email}</span> with your download links.
                  </p>
                  
                  <div className="bg-muted/30 rounded-2xl p-6 mb-12 text-left">
                    <h3 className="font-bold mb-4 flex items-center gap-2">
                      <Download className="h-5 w-5 text-accent" /> Available Downloads
                    </h3>
                    <div className="space-y-3">
                      {cart.map(item => (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-card border rounded-lg">
                          <span className="font-medium text-sm truncate pr-4">{item.name}</span>
                          <Button size="sm" variant="secondary" className="bg-accent text-accent-foreground">
                            Download
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button size="lg" onClick={handleFinish} className="bg-primary text-white px-12">
                    Back to Home
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Summary */}
          {currentStep !== 2 && (
            <div className="space-y-6">
              <div className="bg-card rounded-2xl border p-6 shadow-sm">
                <h3 className="font-bold text-lg mb-4">Your Order</h3>
                <div className="space-y-4 mb-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-12 h-12 rounded border bg-white overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">{item.name}</p>
                        <p className="text-[10px] text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-xs font-bold text-primary">₦{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Separator className="mb-4" />
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Subtotal</span>
                    <span>₦{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Discount</span>
                    <span className="text-green-600">-₦{discount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-bold text-primary text-lg">
                    <span>Total</span>
                    <span>₦{finalTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-xs text-blue-800">
                <p className="font-bold mb-1 flex items-center gap-1">
                  <Download className="h-3 w-3" /> Digital Product Policy
                </p>
                <p>Digital products are delivered instantly. Due to the nature of digital assets, they are non-refundable once downloaded.</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
