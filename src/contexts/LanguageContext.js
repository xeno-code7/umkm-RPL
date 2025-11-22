import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  en: {
    menu: 'Menu',
    category: 'Category',
    all: 'All',
    addToCart: 'Add to Cart',
    cart: 'Cart',
    checkout: 'Checkout',
    total: 'Total',
    orderNow: 'Order Now',
    items: 'items',
    emptyCart: 'Your cart is empty',
    viewMenu: 'View Menu',
    availableFrom: 'Available from',
    to: 'to',
    orderVia: 'Order via WhatsApp',
    remove: 'Remove'
  },
  id: {
    menu: 'Menu',
    category: 'Kategori',
    all: 'Semua',
    addToCart: 'Tambah ke Keranjang',
    cart: 'Keranjang',
    checkout: 'Checkout',
    total: 'Total',
    orderNow: 'Pesan Sekarang',
    items: 'item',
    emptyCart: 'Keranjang Anda kosong',
    viewMenu: 'Lihat Menu',
    availableFrom: 'Tersedia dari',
    to: 'hingga',
    orderVia: 'Pesan via WhatsApp',
    remove: 'Hapus'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('id');

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'id' ? 'en' : 'id');
  };

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
