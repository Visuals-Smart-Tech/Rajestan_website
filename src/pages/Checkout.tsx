import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Building2, Smartphone, CheckCircle2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal } = useStore();
  const [selectedPayment, setSelectedPayment] = useState<string>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'upi', name: 'UPI', icon: Smartphone },
    { id: 'wallet', name: 'Digital Wallet', icon: Wallet },
    { id: 'netbanking', name: 'Net Banking', icon: Building2 },
  ];

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setOrderPlaced(true);
    toast.success('Order placed successfully!');

    // Redirect after 3 seconds
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  const total = getCartTotal() + 50 + Math.round(getCartTotal() * 0.05);

  if (cart.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <CheckCircle2 className="h-24 w-24 text-green-500 mx-auto mb-6" />
          </motion.div>
          <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
            Order Placed Successfully!
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            Your order has been confirmed
          </p>
          <p className="text-sm text-muted-foreground">
            Redirecting to home page...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-2">
            Secure <span className="text-primary">Checkout</span>
          </h1>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Lock className="h-4 w-4" />
            <span>Your payment information is secure</span>
          </div>
        </motion.div>

        <form onSubmit={handlePayment}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Delivery Information */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Card className="glass-card shadow-soft">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
                      Delivery Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="Enter your name" required />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="+91 98765 43210" required />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="address">Delivery Address</Label>
                        <Input id="address" placeholder="Street address" required />
                      </div>
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input id="city" placeholder="City" required />
                      </div>
                      <div>
                        <Label htmlFor="pincode">Pincode</Label>
                        <Input id="pincode" placeholder="123456" required />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="glass-card shadow-soft">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
                      Payment Method
                    </h2>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {paymentMethods.map((method) => (
                        <motion.button
                          key={method.id}
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedPayment(method.id)}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            selectedPayment === method.id
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <method.icon
                            className={`h-8 w-8 mx-auto mb-2 ${
                              selectedPayment === method.id ? 'text-primary' : 'text-muted-foreground'
                            }`}
                          />
                          <p
                            className={`text-sm font-medium ${
                              selectedPayment === method.id ? 'text-primary' : 'text-foreground'
                            }`}
                          >
                            {method.name}
                          </p>
                        </motion.button>
                      ))}
                    </div>

                    <AnimatePresence mode="wait">
                      {selectedPayment === 'card' && (
                        <motion.div
                          key="card"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          className="space-y-4"
                        >
                          <div>
                            <Label htmlFor="cardNumber">Card Number</Label>
                            <Input id="cardNumber" placeholder="1234 5678 9012 3456" required />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="expiry">Expiry Date</Label>
                              <Input id="expiry" placeholder="MM/YY" required />
                            </div>
                            <div>
                              <Label htmlFor="cvv">CVV</Label>
                              <Input id="cvv" type="password" placeholder="123" maxLength={3} required />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {selectedPayment === 'upi' && (
                        <motion.div
                          key="upi"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                        >
                          <Label htmlFor="upiId">UPI ID</Label>
                          <Input id="upiId" placeholder="yourname@upi" required />
                        </motion.div>
                      )}

                      {selectedPayment === 'wallet' && (
                        <motion.div
                          key="wallet"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                        >
                          <Label htmlFor="walletPhone">Phone Number</Label>
                          <Input id="walletPhone" type="tel" placeholder="+91 98765 43210" required />
                        </motion.div>
                      )}

                      {selectedPayment === 'netbanking' && (
                        <motion.div
                          key="netbanking"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                        >
                          <Label htmlFor="bank">Select Bank</Label>
                          <select
                            id="bank"
                            className="w-full p-2 rounded-lg border border-border bg-background"
                            required
                          >
                            <option value="">Choose your bank</option>
                            <option value="sbi">State Bank of India</option>
                            <option value="hdfc">HDFC Bank</option>
                            <option value="icici">ICICI Bank</option>
                            <option value="axis">Axis Bank</option>
                          </select>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="glass-card shadow-royal sticky top-24">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
                    Order Summary
                  </h2>

                  <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
                    {cart.map((cartItem) => (
                      <div key={cartItem.item.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {cartItem.item.name} × {cartItem.quantity}
                        </span>
                        <span className="font-semibold">
                          ₹{cartItem.item.price * cartItem.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 mb-6 pt-4 border-t border-border">
                    <div className="flex justify-between text-muted-foreground text-sm">
                      <span>Subtotal</span>
                      <span>₹{getCartTotal()}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground text-sm">
                      <span>Delivery Fee</span>
                      <span>₹50</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground text-sm">
                      <span>GST (5%)</span>
                      <span>₹{Math.round(getCartTotal() * 0.05)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-6 pt-4 border-t border-border">
                    <span className="text-lg font-heading font-bold text-foreground">Total</span>
                    <span className="text-2xl font-heading font-bold text-primary">₹{total}</span>
                  </div>

                  <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full gradient-royal text-white shadow-royal"
                  >
                    {isProcessing ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        Processing...
                      </motion.div>
                    ) : (
                      `Pay ₹${total}`
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
