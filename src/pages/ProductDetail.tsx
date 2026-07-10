import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { MOCK_PRODUCTS } from '../data/mockData';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Download, 
  CheckCircle2, 
  Share2, 
  MessageSquare,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Clock
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import ProductCard from '../components/products/ProductCard';
import { toast } from 'sonner';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Button asChild><Link to="/shop">Back to Shop</Link></Button>
        </div>
      </Layout>
    );
  }

  const relatedProducts = MOCK_PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  return (
    <Layout>
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/shop" className="hover:text-primary">Shop</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium truncate">{product.name}</span>
          </div>
        </div>
      </div>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border bg-white">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className={`aspect-square rounded-lg border overflow-hidden cursor-pointer hover:border-accent transition-colors ${i === 0 ? 'border-accent' : ''}`}>
                    <img src={product.image} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary" className="bg-accent/10 text-accent-foreground border-accent/20">
                  {product.category}
                </Badge>
                {product.isBestSeller && <Badge className="bg-primary text-white">Best Seller</Badge>}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted'}`} />
                    ))}
                  </div>
                  <span className="font-bold">{product.rating}</span>
                  <span className="text-muted-foreground">({product.reviewsCount} reviews)</span>
                </div>
                <div className="h-4 w-px bg-border" />
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Download className="h-4 w-4" />
                  <span>{product.downloadsCount}+ Downloads</span>
                </div>
              </div>

              <div className="bg-muted/30 p-6 rounded-2xl mb-8">
                <div className="text-3xl font-bold text-primary mb-1">
                  ₦{product.price.toLocaleString()}
                </div>
                <p className="text-sm text-muted-foreground mb-6">One-time payment. Lifetime access.</p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="flex-1 bg-primary hover:bg-primary/90 text-white" onClick={() => addToCart(product)}>
                    <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                  </Button>
                  <Button size="lg" variant="outline" onClick={() => toggleWishlist(product)}>
                    <Heart className={`mr-2 h-5 w-5 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}`} /> 
                    {isInWishlist(product.id) ? 'Wishlisted' : 'Add to Wishlist'}
                  </Button>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="font-semibold flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent" /> Key Features:
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-6 border-t mt-auto">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <ShieldCheck className="h-6 w-6 text-primary mx-auto mb-1" />
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Secure Payment</span>
                  </div>
                  <div className="text-center">
                    <Zap className="h-6 w-6 text-primary mx-auto mb-1" />
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Instant Delivery</span>
                  </div>
                  <div className="text-center">
                    <Clock className="h-6 w-6 text-primary mx-auto mb-1" />
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Lifetime Access</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={handleShare}>
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Tabs */}
      <section className="py-12 border-t">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-12">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="content">What's Inside</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({product.reviewsCount})</TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="max-w-3xl mx-auto">
              <div className="prose prose-blue max-w-none">
                <h3 className="text-2xl font-bold mb-4">About this product</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {product.description}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our {product.name} has been meticulously crafted by industry experts to provide you with the highest quality {product.category.toLowerCase()}. Whether you're looking to advance your career, streamline your business operations, or learn new skills, this digital asset is designed to deliver immediate results.
                </p>
                <h4 className="text-lg font-bold mb-3">Why choose Queen Digital Hub?</h4>
                <p className="text-muted-foreground leading-relaxed">
                  We specialize in high-impact digital products that are not only beautiful but functional. Every template and guide we offer undergoes a rigorous quality check to ensure it meets our standards of excellence.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="content" className="max-w-3xl mx-auto">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-4">What you'll receive</h3>
                <div className="grid gap-4">
                  {[
                    'Direct download link sent to your email instantly',
                    'Multiple file formats (PDF, DOCX, XLSX as applicable)',
                    'Comprehensive user guide and documentation',
                    'Access to future updates for this product',
                    'Priority customer support'
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl border bg-card">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="max-w-3xl mx-auto">
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">Customer Reviews</h3>
                  <Button>Write a Review</Button>
                </div>
                
                {/* Mock Reviews */}
                <div className="space-y-6">
                  {[
                    { name: 'Olawale Johnson', rating: 5, date: '2 days ago', comment: 'Absolutely brilliant template. Saved me hours of work and the design is top-notch.' },
                    { name: 'Chichi Amadi', rating: 4, date: '1 week ago', comment: 'Very helpful guide. The behavioral questions section was particularly insightful.' },
                    { name: 'Musa Ibrahim', rating: 5, date: '2 weeks ago', comment: 'Instant download worked perfectly. Highly recommend this for anyone in the medical field.' }
                  ].map((review, i) => (
                    <div key={i} className="border-b pb-6 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-bold">{review.name}</div>
                        <div className="text-sm text-muted-foreground">{review.date}</div>
                      </div>
                      <div className="flex mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-accent text-accent' : 'text-muted'}`} />
                        ))}
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-10">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProductDetail;
