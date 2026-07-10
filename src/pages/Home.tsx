import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Hero from '../components/layout/Hero';
import { MOCK_PRODUCTS, CATEGORIES } from '../data/mockData';
import ProductCard from '../components/products/ProductCard';
import { Button } from '../components/ui/button';
import { ArrowRight, Sparkles, BookOpen, Briefcase, Layout as LayoutIcon, Camera, PenTool } from 'lucide-react';

const categoryIcons: Record<string, any> = {
  'CV Templates': Briefcase,
  'Business E-books': BookOpen,
  'Social Media': Camera,
  'Planners': LayoutIcon,
  'Journals': PenTool,
};

const Home = () => {
  const bestSellers = MOCK_PRODUCTS.filter(p => p.isBestSeller);
  const newArrivals = MOCK_PRODUCTS.slice(4, 8);

  return (
    <Layout>
      <Hero />

      {/* Category Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Browse by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our wide range of digital products tailored to your professional and personal needs.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.slice(0, 5).map((category) => {
              const Icon = categoryIcons[category] || Sparkles;
              return (
                <Link 
                  key={category}
                  to={`/shop?category=${category}`}
                  className="group bg-card p-6 rounded-xl border hover:border-accent hover:shadow-md transition-all text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-primary mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-medium text-sm sm:text-base">{category}</h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2">Our Best Sellers</h2>
              <p className="text-muted-foreground">Discover our most popular and highest-rated digital products.</p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex hover:text-accent">
              <Link to="/shop">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 -skew-x-12 translate-x-1/4" />
            <div className="px-8 py-16 md:px-16 text-center md:text-left relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start Your Digital Journey Today</h2>
                <p className="text-blue-100 text-lg mb-8">
                  Join 10,000+ professionals using Queen Digital Hub to accelerate their growth. Get instant access to premium resources.
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                    <Link to="/shop">Shop Now</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                    <Link to="/login">Create Free Account</Link>
                  </Button>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="grid grid-cols-2 gap-4">
                   <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-sm flex flex-col items-center justify-center text-white border border-white/20">
                      <span className="text-2xl font-bold text-accent">500+</span>
                      <span className="text-[10px] uppercase">Products</span>
                   </div>
                   <div className="w-32 h-32 rounded-2xl bg-white/10 backdrop-blur-sm flex flex-col items-center justify-center text-white border border-white/20 mt-8">
                      <span className="text-2xl font-bold text-accent">10k+</span>
                      <span className="text-[10px] uppercase">Customers</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">New Arrivals</h2>
            <p className="text-muted-foreground">Stay ahead with our latest additions to the hub.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
