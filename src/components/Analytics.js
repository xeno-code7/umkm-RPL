import React, { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Eye, ShoppingCart, TrendingUp, Award } from 'lucide-react';

export const Analytics = ({ businessId, analytics }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMenuItems();
  }, [businessId]);

  const loadMenuItems = async () => {
    try {
      const menuDoc = await getDoc(doc(db, 'menus', businessId));
      if (menuDoc.exists()) {
        setMenuItems(menuDoc.data().items || []);
      }
    } catch (error) {
      console.error('Error loading menu items:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTopItems = () => {
    if (!analytics?.itemClicks || menuItems.length === 0) return [];
    
    const itemsWithClicks = menuItems.map(item => ({
      ...item,
      clicks: analytics.itemClicks[item.id] || 0
    }));

    return itemsWithClicks
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 5);
  };

  const topItems = getTopItems();

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Analitik</h2>
        <p className="text-gray-600">Lihat performa menu Anda</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Total Views */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Eye className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5 opacity-60" />
          </div>
          <p className="text-blue-100 text-sm mb-1">Total Pengunjung</p>
          <p data-testid="total-views" className="text-3xl font-bold">{analytics?.views || 0}</p>
        </div>

        {/* Total Orders */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <ShoppingCart className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5 opacity-60" />
          </div>
          <p className="text-emerald-100 text-sm mb-1">Total Pesanan</p>
          <p data-testid="total-orders" className="text-3xl font-bold">{analytics?.totalOrders || 0}</p>
        </div>

        {/* Conversion Rate */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Award className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5 opacity-60" />
          </div>
          <p className="text-purple-100 text-sm mb-1">Conversion Rate</p>
          <p data-testid="conversion-rate" className="text-3xl font-bold">
            {analytics?.views > 0 
              ? ((analytics.totalOrders / analytics.views) * 100).toFixed(1) 
              : '0.0'}%
          </p>
        </div>
      </div>

      {/* Top Items */}
      <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center space-x-2">
          <Award className="w-5 h-5 text-yellow-500" />
          <span>Item Paling Populer</span>
        </h3>
        {topItems.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Belum ada data klik item</p>
        ) : (
          <div className="space-y-3">
            {topItems.map((item, index) => (
              <div
                key={item.id}
                data-testid={`top-item-${index}`}
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                {item.photoUrl && (
                  <img
                    src={item.photoUrl}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-emerald-600">{item.clicks}</p>
                  <p className="text-xs text-gray-500">klik</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
