import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, Clock, Download } from 'lucide-react';
import { Button } from '../ui/button';
import { MOCK_PRODUCTS } from '../../data/mockData';
import ProductCard from '../products/ProductCard';

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-primary py-16 sm:py-24">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 blur-3xl opacity-20">
        <div className="aspect-square h-[400px] rounded-full bg-accent" />
      </div>
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 blur-3xl opacity-10">
        <div className="aspect-square h-[300px] rounded-full bg-white" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-700 text-accent text-sm font-medium">
              <Zap className="h-4 w-4" />
              <span>Instant Digital Downloads</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Elevate Your Career with <span className="text-accent">Premium</span> Digital Assets
            </h1>
            <p className="text-blue-100 text-lg sm:text-xl max-w-xl mx-auto lg:mx-0">
              Professional CV templates, business guides, and educational resources designed to help you stand out and succeed in the Nigerian market.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8">
                <Link to="/shop">
                  Browse Marketplace <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 px-8">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-4">
              <div className="flex items-center gap-2 text-blue-200">
                <ShieldCheck className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-blue-200">
                <Clock className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">Lifetime Access</span>
              </div>
              <div className="flex items-center gap-2 text-blue-200">
                <Download className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">Instant Delivery</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative animate-in fade-in slide-in-from-right duration-700">
            <div className="relative z-10 grid grid-cols-2 gap-4">
              {MOCK_PRODUCTS.slice(0, 4).map((product, i) => (
                <div key={product.id} className={`transform ${i % 2 === 0 ? '-translate-y-8' : 'translate-y-8'}`}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
