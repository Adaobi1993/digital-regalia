import React, { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Tag, 
  BarChart3, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  ChevronRight,
  TrendingUp,
  Download,
  CheckCircle2,
  Star,
  Clock,
  AlertCircle
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";
import { MOCK_PRODUCTS, MOCK_COUPONS } from "../data/mockData";
import { Switch } from "../components/ui/switch";

const salesData = [
  { name: 'Mon', sales: 45000 },
  { name: 'Tue', sales: 52000 },
  { name: 'Wed', sales: 48000 },
  { name: 'Thu', sales: 61000 },
  { name: 'Fri', sales: 55000 },
  { name: 'Sat', sales: 67000 },
  { name: 'Sun', sales: 72000 },
];

const AdminOverview = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: '₦1,240,000', change: '+12.5%', icon: BarChart3, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Orders', value: '156', change: '+8.2%', icon: ShoppingCart, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Total Customers', value: '1,420', change: '+5.4%', icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Digital Downloads', value: '5,840', change: '+18.1%', icon: Download, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-card rounded-2xl border p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <Badge variant="outline" className="text-green-600 bg-green-50 border-green-200">
                {stat.change}
              </Badge>
            </div>
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <h3 className="text-2xl font-bold text-primary">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-card rounded-2xl border p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold">Revenue Analytics</h3>
            <select className="text-xs border rounded px-2 py-1 bg-muted/50 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#003366" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#003366" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#666'}} />
                <YAxis hide />
                <RechartsTooltip />
                <Area type="monotone" dataKey="sales" stroke="#003366" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card rounded-2xl border p-6">
          <h3 className="text-lg font-bold mb-6">Recent Orders</h3>
          <div className="space-y-4">
            {[
              { id: '#4521', user: 'Olawale J.', total: '₦5,500', status: 'Completed', time: '2m ago' },
              { id: '#4520', user: 'Sarah D.', total: '₦12,000', status: 'Pending', time: '15m ago' },
              { id: '#4519', user: 'Musa I.', total: '₦8,500', status: 'Completed', time: '1h ago' },
              { id: '#4518', user: 'Chichi A.', total: '₦25,000', status: 'Failed', time: '3h ago' },
            ].map((order, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl border bg-muted/30">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    order.status === 'Completed' ? 'bg-green-100 text-green-600' : 
                    order.status === 'Pending' ? 'bg-orange-100 text-orange-600' : 'bg-red-100 text-red-600'
                  }`}>
                    <ShoppingCart className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">{order.user}</p>
                    <p className="text-[10px] text-muted-foreground">{order.id} • {order.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold">{order.total}</p>
                  <p className={`text-[10px] font-bold ${
                    order.status === 'Completed' ? 'text-green-600' : 
                    order.status === 'Pending' ? 'text-orange-600' : 'text-red-600'
                  }`}>{order.status}</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" className="w-full mt-6 text-primary" size="sm">View All Orders</Button>
        </div>
      </div>
    </div>
  );
};

const AdminProducts = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Manage Products</h2>
        <Button className="bg-primary text-white">
          <Plus className="mr-2 h-4 w-4" /> Add New Product
        </Button>
      </div>

      <div className="bg-card rounded-2xl border overflow-hidden">
        <div className="p-4 border-b bg-muted/20">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search products..." className="pl-10 h-9" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/30 border-b">
              <tr>
                <th className="text-left px-6 py-4 font-semibold">Product</th>
                <th className="text-left px-6 py-4 font-semibold">Category</th>
                <th className="text-left px-6 py-4 font-semibold">Price</th>
                <th className="text-left px-6 py-4 font-semibold">Sales</th>
                <th className="text-left px-6 py-4 font-semibold">Rating</th>
                <th className="text-right px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {MOCK_PRODUCTS.map(product => (
                <tr key={product.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt="" className="w-10 h-10 rounded border object-cover" />
                      <span className="font-bold truncate max-w-[200px]">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline">{product.category}</Badge>
                  </td>
                  <td className="px-6 py-4 font-bold">₦{product.price.toLocaleString()}</td>
                  <td className="px-6 py-4">{product.downloadsCount}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-accent text-accent" />
                      {product.rating}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AdminCoupons = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Manage Coupons</h2>
        <Button className="bg-primary text-white">
          <Plus className="mr-2 h-4 w-4" /> Create Coupon
        </Button>
      </div>

      <div className="bg-card rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/30 border-b">
              <tr>
                <th className="text-left px-6 py-4 font-semibold">Code</th>
                <th className="text-left px-6 py-4 font-semibold">Type</th>
                <th className="text-left px-6 py-4 font-semibold">Value</th>
                <th className="text-left px-6 py-4 font-semibold">Active</th>
                <th className="text-right px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {MOCK_COUPONS.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4">
                    <Badge variant="secondary" className="font-mono">{coupon.code}</Badge>
                  </td>
                  <td className="px-6 py-4 capitalize">{coupon.type}</td>
                  <td className="px-6 py-4 font-bold">
                    {coupon.type === "percentage"
                      ? `${coupon.value}%`
                      : `₦${coupon.value.toLocaleString()}`}
                  </td>
                  <td className="px-6 py-4">
                    <Switch checked={coupon.isActive} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const menuItems = [
    { label: 'Overview', icon: LayoutDashboard, path: '/admin' },
    { label: 'Products', icon: Package, path: '/admin/products' },
    { label: 'Orders', icon: ShoppingCart, path: '/admin/orders' },
    { label: 'Customers', icon: Users, path: '/admin/customers' },
    { label: 'Coupons', icon: Tag, path: '/admin/coupons' },
    { label: 'Reports', icon: BarChart3, path: '/admin/reports' },
  ];

  return (
    <Layout>
      <div className="bg-muted/10 min-h-[calc(100vh-64px)]">
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-5 gap-8">
            
            {/* Admin Sidebar */}
            <aside className="lg:col-span-1">
              <div className="bg-card rounded-2xl border shadow-sm sticky top-24 overflow-hidden">
                <div className="p-6 border-b">
                  <h1 className="text-xl font-bold text-primary">Admin Console</h1>
                  <p className="text-xs text-muted-foreground mt-1">Management Hub</p>
                </div>
                <nav className="p-2">
                  {menuItems.map((item) => {
                    const isActive = currentPath === item.path;
                    return (
                      <Link 
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                          isActive 
                            ? 'bg-primary text-white shadow-md' 
                            : 'text-muted-foreground hover:bg-muted hover:text-primary'
                        }`}
                      >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Admin Content Area */}
            <main className="lg:col-span-4 space-y-8">
              <Routes>
                <Route index element={<AdminOverview />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="orders" element={<div className="p-20 text-center text-muted-foreground bg-card rounded-2xl border">Orders Management Coming Soon</div>} />
                <Route path="customers" element={<div className="p-20 text-center text-muted-foreground bg-card rounded-2xl border">Customers Management Coming Soon</div>} />
                <Route path="coupons" element={<AdminCoupons />} />
                <Route path="reports" element={<div className="p-20 text-center text-muted-foreground bg-card rounded-2xl border">Analytics Reports Coming Soon</div>} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
