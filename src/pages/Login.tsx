import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { 
  LogIn, 
  Mail, 
  Lock, 
  ShieldCheck, 
  ArrowRight,
  User as UserIcon,
  Crown
} from 'lucide-react';
import { toast } from 'sonner';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      // Check for admin login (simulated)
      if (email === 'admin@queendigitalhub.com') {
        login(email, 'admin');
        toast.success('Admin login successful!');
        navigate('/admin');
      } else {
        login(email, 'user');
        toast.success('Login successful!');
        navigate(from, { replace: true });
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-3xl border shadow-xl overflow-hidden">
            <div className="bg-primary p-8 text-center text-white">
              <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
              <p className="text-blue-100">Sign in to access your digital hub</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      className="pl-10"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="password">Password</Label>
                    <Link to="#" className="text-xs text-primary hover:underline font-medium">Forgot password?</Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-10"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary text-white h-12 text-lg font-bold"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Sign In <LogIn className="h-5 w-5" />
                  </span>
                )}
              </Button>

              <div className="text-center text-sm text-muted-foreground pt-4">
                Don't have an account? <Link to="#" className="text-primary font-bold hover:underline">Sign up for free</Link>
              </div>

              <div className="border-t pt-6 space-y-4">
                <p className="text-[10px] uppercase font-bold text-muted-foreground text-center tracking-widest">Demo Accounts</p>
                <div className="grid grid-cols-1 gap-2">
                  <button 
                    type="button"
                    onClick={() => { setEmail('user@example.com'); setPassword('password'); }}
                    className="flex items-center justify-between p-3 rounded-lg border bg-muted/30 hover:bg-muted transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <UserIcon className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="text-xs font-bold">Standard User</p>
                        <p className="text-[10px] text-muted-foreground">user@example.com</p>
                      </div>
                    </div>
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  </button>
                  <button 
                    type="button"
                    onClick={() => { setEmail('admin@queendigitalhub.com'); setPassword('password'); }}
                    className="flex items-center justify-between p-3 rounded-lg border bg-accent/5 hover:bg-accent/10 border-accent/20 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Crown className="h-4 w-4 text-accent" />
                      <div>
                        <p className="text-xs font-bold text-accent-foreground">Administrator</p>
                        <p className="text-[10px] text-muted-foreground">admin@queendigitalhub.com</p>
                      </div>
                    </div>
                    <ArrowRight className="h-3 w-3 text-accent" />
                  </button>
                </div>
              </div>
            </form>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-2 text-muted-foreground">
            <ShieldCheck className="h-4 w-4" />
            <span className="text-xs">Secure login with 256-bit encryption</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Login;
