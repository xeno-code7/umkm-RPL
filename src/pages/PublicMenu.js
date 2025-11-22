import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Store, 
  MapPin, 
  Clock, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2,
  Languages,
  MessageCircle
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export const PublicMenu = () => {
  const { businessId } = useParams();
  const { language, toggleLanguage, t } = useLanguage();
  const [business, setBusiness] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    if (businessId) {
      loadMenuData();
      trackView();
    }
  }, [businessId]);

  const loadMenuData = async () => {
    try {
      const businessDoc = await getDoc(doc(db, 'businesses', businessId));
      if (businessDoc.exists() && businessDoc.data().published) {
        setBusiness(businessDoc.data());
      } else {
        toast.error('Menu tidak ditemukan atau belum dipublikasi');
        return;
      }

      const menuDoc = await getDoc(doc(db, 'menus', businessId));
      if (menuDoc.exists()) {
        const items = menuDoc.data().items || [];
        setMenuItems(items.sort((a, b) => a.order - b.order));
        
        const cats = menuDoc.data().categories || [];
        setCategories(cats);
      }
    } catch (error) {
      console.error('Error loading menu:', error);
      toast.error('Gagal memuat menu');
    } finally {
      setLoading(false);
    }
  };

  const trackView = async () => {
    try {
      await updateDoc(doc(db, 'analytics', businessId), {
        views: increment(1),
        lastUpdated: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error tracking view:', error);
    }
  };

  const trackItemClick = async (itemId) => {
    try {
      await updateDoc(doc(db, 'analytics', businessId), {
        [`itemClicks.${itemId}`]: increment(1)
      });
    } catch (error) {
      console.error('Error tracking click:', error);
    }
  };

  const addToCart = (item) => {
    trackItemClick(item.id);
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    toast.success(`${item.name} ditambahkan ke keranjang`);
  };

  const updateQuantity = (itemId, change) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) {
          return null;
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
    toast.success('Item dihapus dari keranjang');
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast.error('Keranjang masih kosong');
      return;
    }

    // Track order
    try {
      await updateDoc(doc(db, 'analytics', businessId), {
        totalOrders: increment(1)
      });
    } catch (error) {
      console.error('Error tracking order:', error);
    }

    // Generate WhatsApp message
    let message = `Halo, saya ingin memesan:\n\n`;
    cart.forEach(item => {
      message += `${item.quantity}x ${item.name} - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n`;
    });
    message += `\nTotal: Rp ${getTotal().toLocaleString('id-ID')}`;

    const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat menu...</p>
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Menu tidak ditemukan</p>
        </div>
      </div>
    );
  }

  const isMinimalist = business.template === 'minimalist';

  return (
    <div className={`min-h-screen ${
      isMinimalist 
        ? 'bg-gray-50' 
        : 'bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100'
    }`}>
      {/* Header */}
      <header className={`${
        isMinimalist 
          ? 'bg-white border-b border-gray-200' 
          : 'bg-white/90 backdrop-blur-xl border-b-2 border-purple-200'
      } sticky top-0 z-50 shadow-sm`}>
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                isMinimalist 
                  ? 'bg-gray-800' 
                  : 'bg-gradient-to-br from-pink-500 to-purple-600'
              }`}>
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${
                  isMinimalist 
                    ? 'text-gray-800' 
                    : 'bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent'
                }`}>
                  {business.name}
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                data-testid="language-toggle-btn"
                onClick={toggleLanguage}
                variant="outline"
                size="sm"
                className={isMinimalist ? 'border-gray-300' : 'border-purple-300'}
              >
                <Languages className="w-4 h-4 mr-1" />
                {language === 'id' ? 'EN' : 'ID'}
              </Button>
              <Button
                data-testid="cart-toggle-btn"
                onClick={() => setShowCart(!showCart)}
                className={`relative ${
                  isMinimalist 
                    ? 'bg-gray-800 hover:bg-gray-900' 
                    : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </Button>
            </div>
          </div>
          <div className="flex items-start space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{business.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{business.hours}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Categories */}
        <div className="mb-6 flex flex-wrap gap-2">
          <Button
            data-testid="category-all"
            onClick={() => setSelectedCategory('all')}
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            className={selectedCategory === 'all' 
              ? (isMinimalist 
                  ? 'bg-gray-800 hover:bg-gray-900' 
                  : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700')
              : (isMinimalist ? 'border-gray-300' : 'border-purple-300')
            }
          >
            {t('all')}
          </Button>
          {categories.map(category => (
            <Button
              key={category}
              data-testid={`category-${category.toLowerCase()}`}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className={selectedCategory === category 
                ? (isMinimalist 
                    ? 'bg-gray-800 hover:bg-gray-900' 
                    : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700')
                : (isMinimalist ? 'border-gray-300' : 'border-purple-300')
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
          {filteredItems.map(item => (
            <div
              key={item.id}
              data-testid={`menu-item-${item.id}`}
              className={`${
                isMinimalist 
                  ? 'bg-white border border-gray-200 hover:shadow-md' 
                  : 'bg-white/90 backdrop-blur-sm border-2 border-purple-200 hover:shadow-xl hover:border-purple-400'
              } rounded-xl overflow-hidden transition-all duration-300`}
            >
              {item.photoUrl && (
                <img
                  src={item.photoUrl}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                  <Badge className={isMinimalist ? 'bg-gray-100 text-gray-800' : 'bg-purple-100 text-purple-800'}>
                    {item.category}
                  </Badge>
                </div>
                {item.description && (
                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                )}
                <div className="flex items-center justify-between">
                  <span className={`text-xl font-bold ${
                    isMinimalist ? 'text-gray-800' : 'text-purple-600'
                  }`}>
                    Rp {item.price.toLocaleString('id-ID')}
                  </span>
                  <Button
                    data-testid={`add-to-cart-${item.id}`}
                    onClick={() => addToCart(item)}
                    size="sm"
                    className={isMinimalist 
                      ? 'bg-gray-800 hover:bg-gray-900' 
                      : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700'
                    }
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {t('addToCart')}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowCart(false)}>
          <div
            className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`sticky top-0 ${
              isMinimalist ? 'bg-gray-800' : 'bg-gradient-to-r from-pink-600 to-purple-600'
            } text-white p-4 z-10`}>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">{t('cart')}</h2>
                <button
                  data-testid="close-cart-btn"
                  onClick={() => setShowCart(false)}
                  className="text-white hover:text-gray-200"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-4">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500 py-8">{t('emptyCart')}</p>
              ) : (
                <>
                  <div className="space-y-3 mb-4">
                    {cart.map(item => (
                      <div
                        key={item.id}
                        data-testid={`cart-item-${item.id}`}
                        className="bg-gray-50 rounded-lg p-3"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-800">{item.name}</h4>
                          <button
                            data-testid={`remove-from-cart-${item.id}`}
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <button
                              data-testid={`decrease-qty-${item.id}`}
                              onClick={() => updateQuantity(item.id, -1)}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                isMinimalist 
                                  ? 'bg-gray-200 hover:bg-gray-300' 
                                  : 'bg-purple-100 hover:bg-purple-200'
                              }`}
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-semibold w-8 text-center">{item.quantity}</span>
                            <button
                              data-testid={`increase-qty-${item.id}`}
                              onClick={() => updateQuantity(item.id, 1)}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                isMinimalist 
                                  ? 'bg-gray-200 hover:bg-gray-300' 
                                  : 'bg-purple-100 hover:bg-purple-200'
                              }`}
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="font-bold text-gray-800">
                            Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={`border-t-2 ${
                    isMinimalist ? 'border-gray-200' : 'border-purple-200'
                  } pt-4 mb-4`}>
                    <div className="flex items-center justify-between text-lg font-bold">
                      <span>{t('total')}:</span>
                      <span data-testid="cart-total" className={isMinimalist ? 'text-gray-800' : 'text-purple-600'}>
                        Rp {getTotal().toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>

                  <Button
                    data-testid="checkout-btn"
                    onClick={handleCheckout}
                    className={`w-full h-12 font-semibold shadow-lg ${
                      isMinimalist 
                        ? 'bg-gray-800 hover:bg-gray-900' 
                        : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700'
                    }`}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    {t('orderVia')}
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
