export type Category = 
  | 'CV Templates' 
  | 'Cover Letter Templates' 
  | 'Interview Guides' 
  | 'Training Courses' 
  | 'Medical Records' 
  | 'Business E-books' 
  | 'Planners' 
  | 'Social Media' 
  | 'Journals';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  rating: number;
  reviewsCount: number;
  isBestSeller?: boolean;
  downloadsCount: number;
  features: string[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  avatar?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'failed';
  paymentMethod: 'paystack' | 'flutterwave';
  date: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  isActive: boolean;
}
