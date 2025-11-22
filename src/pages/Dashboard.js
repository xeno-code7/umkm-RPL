import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  collection,
  query,
  where,
  getDocs
} from 'firebase/firestore';
import { db } from '../firebase';
import { 
  Store, 
  MapPin, 
  Clock, 
  Phone, 
  LogOut,
  Menu as MenuIcon,
  BarChart3,
  Settings,
  Eye,
  ShoppingCart
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { BusinessSetup } from '../components/BusinessSetup';
import { MenuManager } from '../components/MenuManager';
import { QRCodeGenerator } from '../components/QRCodeGenerator';
import { Analytics } from '../components/Analytics';
import { toast } from 'sonner';

export const Dashboard = () => {
  const { currentUser, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('setup');
  const [business, setBusiness] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      navigate('/auth');
      return;
    }
    loadBusinessData();
  }, [currentUser, navigate]);

  const loadBusinessData = async () => {
    if (!currentUser) return;
    
    setLoading(true);
    try {
      const businessDoc = await getDoc(doc(db, 'businesses', currentUser.uid));
      if (businessDoc.exists()) {
        setBusiness({ id: businessDoc.id, ...businessDoc.data() });
        
        // Load analytics
        const analyticsDoc = await getDoc(doc(db, 'analytics', currentUser.uid));
        if (analyticsDoc.exists()) {
          setAnalytics(analyticsDoc.data());
        } else {
          // Initialize analytics
          await setDoc(doc(db, 'analytics', currentUser.uid), {
            businessId: currentUser.uid,
            views: 0,
            totalOrders: 0,
            itemClicks: {},
            lastUpdated: new Date().toISOString()
          });
          setAnalytics({ views: 0, totalOrders: 0, itemClicks: {} });
        }
      }
    } catch (error) {
      console.error('Error loading business:', error);
      toast.error('Gagal memuat data bisnis');
    } finally {
      setLoading(false);
    }
  };

  const handleBusinessSave = async (businessData) => {
    try {
      const businessRef = doc(db, 'businesses', currentUser.uid);
      await setDoc(businessRef, {
        ...businessData,
        ownerId: currentUser.uid,
        updatedAt: new Date().toISOString()
      }, { merge: true });
      
      await loadBusinessData();
      toast.success('Data bisnis berhasil disimpan!');
    } catch (error) {
      console.error('Error saving business:', error);
      toast.error('Gagal menyimpan data bisnis');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/auth');
    } catch (error) {
      console.error('Error signing out:', error);
      toast.error('Gagal logout');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-emerald-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  {business?.name || 'Dashboard UMKM'}
                </h1>
                <p className="text-sm text-gray-600">{currentUser?.email}</p>
              </div>
            </div>
            <Button
              data-testid="logout-btn"
              onClick={handleSignOut}
              variant="outline"
              className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-4 border border-emerald-100">
              <nav className="space-y-2">
                <button
                  data-testid="tab-setup"
                  onClick={() => setActiveTab('setup')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === 'setup'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-emerald-50'
                  }`}
                >
                  <Settings className="w-5 h-5" />
                  <span>Profil Bisnis</span>
                </button>
                <button
                  data-testid="tab-menu"
                  onClick={() => setActiveTab('menu')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === 'menu'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-emerald-50'
                  }`}
                >
                  <MenuIcon className="w-5 h-5" />
                  <span>Kelola Menu</span>
                </button>
                <button
                  data-testid="tab-qr"
                  onClick={() => setActiveTab('qr')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === 'qr'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-emerald-50'
                  }`}
                >
                  <Eye className="w-5 h-5" />
                  <span>QR & Link</span>
                </button>
                <button
                  data-testid="tab-analytics"
                  onClick={() => setActiveTab('analytics')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === 'analytics'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-emerald-50'
                  }`}
                >
                  <BarChart3 className="w-5 h-5" />
                  <span>Analitik</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 border border-emerald-100">
              {activeTab === 'setup' && (
                <BusinessSetup 
                  business={business} 
                  onSave={handleBusinessSave}
                />
              )}
              {activeTab === 'menu' && (
                <MenuManager 
                  businessId={currentUser.uid}
                  business={business}
                />
              )}
              {activeTab === 'qr' && (
                <QRCodeGenerator 
                  businessId={currentUser.uid}
                  business={business}
                />
              )}
              {activeTab === 'analytics' && (
                <Analytics 
                  businessId={currentUser.uid}
                  analytics={analytics}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
