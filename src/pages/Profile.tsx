import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  User as UserIcon, 
  Settings, 
  Package, 
  Heart, 
  CreditCard,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Mail,
  Smartphone
} from 'lucide-react';
import { Separator } from '../components/ui/separator';

const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1 space-y-4">
            <div className="bg-card rounded-2xl border p-6 text-center">
              <div className="relative inline-block mb-4">
                <img src={user.avatar} alt={user.name} className="h-24 w-24 rounded-full border-4 border-accent shadow-lg" />
                {user.role === 'admin' && (
                  <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-white">Admin</Badge>
                )}
              </div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-sm text-muted-foreground truncate mb-6">{user.email}</p>
              <Button variant="outline" size="sm" className="w-full text-destructive hover:bg-destructive/10" onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" /> Log Out
              </Button>
            </div>

            <nav className="bg-card rounded-2xl border overflow-hidden">
              {[
                { label: 'Profile Settings', icon: UserIcon, active: true },
                { label: 'Order History', icon: Package, active: false },
                { label: 'My Wishlist', icon: Heart, active: false },
                { label: 'Payment Methods', icon: CreditCard, active: false },
                { label: 'Security', icon: ShieldCheck, active: false },
              ].map((item, i) => (
                <button 
                  key={i}
                  className={`w-full flex items-center justify-between px-6 py-4 text-sm font-medium transition-colors ${
                    item.active ? 'bg-primary/5 text-primary border-l-4 border-primary' : 'hover:bg-muted text-muted-foreground'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <item.icon className="h-4 w-4" /> {item.label}
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3 space-y-8">
            <div className="bg-card rounded-2xl border p-8">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold">Profile Settings</h1>
                <Button size="sm">Save Changes</Button>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Display Name</label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input 
                        className="w-full h-11 pl-10 pr-4 rounded-xl border bg-background focus:ring-2 focus:ring-accent outline-none"
                        defaultValue={user.name}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input 
                        className="w-full h-11 pl-10 pr-4 rounded-xl border bg-muted/50 cursor-not-allowed outline-none"
                        defaultValue={user.email}
                        readOnly
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Phone Number</label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input 
                        className="w-full h-11 pl-10 pr-4 rounded-xl border bg-background focus:ring-2 focus:ring-accent outline-none"
                        placeholder="+234 800 000 0000"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-bold mb-4">Email Notifications</h3>
                  <div className="space-y-4">
                    {[
                      'Order confirmations and download links',
                      'Product updates and new releases',
                      'Educational tips and blog newsletters',
                      'Exclusive discounts and sales events'
                    ].map((pref, i) => (
                      <label key={i} className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-5 h-5 rounded border-2 border-primary flex items-center justify-center group-hover:bg-primary/5">
                           <div className="w-2.5 h-2.5 rounded-sm bg-primary" />
                        </div>
                        <span className="text-sm font-medium">{pref}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-2xl border p-8">
                <h3 className="font-bold mb-6 flex items-center gap-2">
                  <Package className="h-5 w-5 text-accent" /> Recent Purchases
                </h3>
                <div className="text-center py-8">
                  <p className="text-sm text-muted-foreground mb-4">You haven't made any purchases yet.</p>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/shop">Browse Catalog</Link>
                  </Button>
                </div>
              </div>
              <div className="bg-card rounded-2xl border p-8">
                <h3 className="font-bold mb-6 flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" /> Wishlist Highlights
                </h3>
                <div className="text-center py-8">
                  <p className="text-sm text-muted-foreground mb-4">Your wishlist is currently empty.</p>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/shop">Discover Products</Link>
                  </Button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
