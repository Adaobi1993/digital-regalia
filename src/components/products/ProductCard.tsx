import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Download } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../contexts/CartContext';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative bg-card rounded-xl border overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-accent/30">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        <div className="absolute top-2 right-2 flex flex-col gap-2 translate-x-12 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          <Button 
            variant="secondary" 
            size="icon" 
            className={`rounded-full shadow-md ${isWishlisted ? 'text-red-500 bg-red-50' : ''}`}
            onClick={() => toggleWishlist(product)}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </Button>
        </div>
        {product.isBestSeller && (
          <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground font-bold">
            Best Seller
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          <Badge variant="outline" className="text-[10px] uppercase tracking-wider text-muted-foreground border-primary/20">
            {product.category}
          </Badge>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors mb-1">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted'}`} 
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviewsCount})</span>
          <span className="text-xs text-muted-foreground ml-auto flex items-center gap-1">
            <Download className="h-3 w-3" /> {product.downloadsCount}+
          </span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-primary">
            ₦{product.price.toLocaleString()}
          </span>
          <Button 
            size="sm" 
            onClick={() => addToCart(product)}
            className="bg-primary hover:bg-primary/90 text-white"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
