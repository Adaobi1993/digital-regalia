import { Product, Category, Coupon } from '../types';

export const CATEGORIES: Category[] = [
  'CV Templates',
  'Cover Letter Templates',
  'Interview Guides',
  'Training Courses',
  'Medical Records',
  'Business E-books',
  'Planners',
  'Social Media',
  'Journals'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Professional Executive CV Template',
    description: 'A modern, ATS-friendly CV template designed for senior executives. Includes customizable sections and professional layout.',
    price: 5500,
    category: 'CV Templates',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 124,
    isBestSeller: true,
    downloadsCount: 1200,
    features: ['ATS Optimized', 'Fully Customizable', 'Free Fonts Included', 'Google Docs & Word Format']
  },
  {
    id: '2',
    name: 'Modern Marketing Cover Letter',
    description: 'Stand out with a creative cover letter template tailored for marketing and advertising roles.',
    price: 3500,
    category: 'Cover Letter Templates',
    image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?q=80&w=800&auto=format&fit=crop',
    rating: 4.5,
    reviewsCount: 89,
    isBestSeller: true,
    downloadsCount: 850,
    features: ['Modern Design', 'Easy to Edit', 'Multiple Color Schemes']
  },
  {
    id: '3',
    name: 'Interview Mastery Guide 2024',
    description: 'Comprehensive guide covering common behavioral questions, salary negotiation, and follow-up strategies.',
    price: 8500,
    category: 'Interview Guides',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 256,
    isBestSeller: true,
    downloadsCount: 3400,
    features: ['Interactive Checklists', 'Video Examples', 'Cheat Sheets']
  },
  {
    id: '4',
    name: 'Customer Service Excellence Course',
    description: 'Digital training module for support teams. Focuses on empathy, problem-solving, and conflict resolution.',
    price: 15000,
    category: 'Training Courses',
    image: 'https://images.unsplash.com/photo-1521791136366-398517526ed8?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    reviewsCount: 67,
    isBestSeller: false,
    downloadsCount: 450,
    features: ['Certificates', 'Quiz Modules', 'Resource Library']
  },
  {
    id: '5',
    name: 'Medical Practice Records System',
    description: 'Ready-to-use digital templates for clinic patient records, appointment scheduling, and history tracking.',
    price: 25000,
    category: 'Medical Records',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop',
    rating: 4.6,
    reviewsCount: 42,
    isBestSeller: false,
    downloadsCount: 180,
    features: ['HIPAA Compliant Structure', 'Excel & PDF Formats', 'Easy Backup']
  },
  {
    id: '6',
    name: 'E-commerce Business Blueprint',
    description: 'Everything you need to know about starting and scaling an online business in Nigeria.',
    price: 12000,
    category: 'Business E-books',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 312,
    isBestSeller: true,
    downloadsCount: 5200,
    features: ['Market Analysis', 'Local Payment Options', 'Logistics Guide']
  },
  {
    id: '7',
    name: 'Ultimate Budgeting Spreadsheet',
    description: 'Advanced Excel/Google Sheets planner for personal and business finance tracking.',
    price: 4500,
    category: 'Planners',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    reviewsCount: 156,
    isBestSeller: false,
    downloadsCount: 2100,
    features: ['Automated Calculations', 'Visual Charts', 'Expense Tracking']
  },
  {
    id: '8',
    name: 'Instagram Growth Bundle',
    description: '100+ Canva templates for posts, stories, and reels. Fully customizable for any niche.',
    price: 7500,
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 198,
    isBestSeller: true,
    downloadsCount: 4300,
    features: ['Canva Direct Links', 'Modern Aesthetics', 'High Resolution']
  }
];

export const MOCK_COUPONS: Coupon[] = [
  {
    id: '1',
    code: 'QDH20',
    type: 'percentage',
    value: 20,
    isActive: true
  },
  {
    id: '2',
    code: 'SAVE1000',
    type: 'fixed',
    value: 1000,
    isActive: true
  }
];
