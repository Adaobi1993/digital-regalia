import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Heart, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { CATEGORIES } from '../../data/mockData';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-primary sm:text-2xl">
              Queen <span className="text-accent">Digital</span> Hub
            </span>
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden flex-1 max-w-md md:flex relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search digital products..."
              className="pl-9 bg-muted/50 focus-visible:ring-accent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/shop" className="text-sm font-medium hover:text-accent transition-colors">Shop</Link>
            <Link to="/blog" className="text-sm font-medium hover:text-accent transition-colors">Blog</Link>
            
            <Link to="/wishlist" className="relative p-2 text-muted-foreground hover:text-primary transition-colors">
              <Heart className="h-5 w-5" />
            </Link>

            <Link to="/cart" className="relative p-2 text-muted-foreground hover:text-primary transition-colors">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full border border-accent" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/profile')}>Profile</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/orders')}>Orders</DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem onClick={() => navigate('/admin')}>
                      <LayoutDashboard className="mr-2 h-4 w-4" /> Admin Dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button size="sm" onClick={() => navigate('/login')} className="bg-primary text-white hover:bg-primary/90">
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background p-4 space-y-4 animate-in slide-in-from-top duration-300">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
          <div className="flex flex-col gap-2">
            <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="px-2 py-1 text-lg font-medium">Shop</Link>
            <div className="pl-4 flex flex-col gap-1 border-l-2 border-accent/20">
              {CATEGORIES.slice(0, 5).map(cat => (
                <Link 
                  key={cat} 
                  to={`/shop?category=${cat}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm text-muted-foreground py-1"
                >
                  {cat}
                </Link>
              ))}
            </div>
            <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="px-2 py-1 text-lg font-medium">Blog</Link>
            <Link to="/cart" onClick={() => setIsMenuOpen(false)} className="px-2 py-1 text-lg font-medium flex justify-between">
              Cart <span>({cartCount})</span>
            </Link>
            {user ? (
              <>
                <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="px-2 py-1 text-lg font-medium">Profile</Link>
                {isAdmin && <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="px-2 py-1 text-lg font-medium text-accent">Admin Dashboard</Link>}
                <button onClick={() => { logout(); setIsMenuOpen(false); }} className="px-2 py-1 text-lg font-medium text-destructive text-left">Logout</button>
              </>
            ) : (
              <Button onClick={() => { navigate('/login'); setIsMenuOpen(false); }}>Sign In</Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
