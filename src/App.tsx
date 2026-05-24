import { useState, useEffect } from 'react';
import { Search, Flame, ShieldAlert, Sparkles, Filter, Info, ShoppingBag, Terminal, CheckCircle } from 'lucide-react';

// Imports types & mock catalogs
import { Medicine, CartItem, Order, User, PaymentMethod, OrderStatus } from './types';
import { MEDICINES, CATEGORIES } from './data/medicines';
import { PHARMACIES } from './data/pharmacies';

// Imports custom page panels
import Navbar from './components/Navbar';
import AuthScreen from './components/AuthScreen';
import CartScreen from './components/CartScreen';
import PaymentScreen from './components/PaymentScreen';
import TrackingScreen from './components/TrackingScreen';
import WalletScreen from './components/WalletScreen';
import PrescriptionUploadModal from './components/PrescriptionUploadModal';
import AdminPanel from './components/AdminPanel';
import DeliveryPanel from './components/DeliveryPanel';

export default function App() {
  // Global Application Reactive States
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [currentTab, setCurrentTab] = useState<'catalog' | 'cart' | 'tracking' | 'wallet'>('catalog');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };
  
  // Filtering Store state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Prescription Scan modals
  const [rxModalTarget, setRxModalTarget] = useState<{ id: string; name: string } | null>(null);
  const [approvedPrescriptions, setApprovedPrescriptions] = useState<Record<string, string>>({}); // id -> rx code

  // Checkout stage
  const [paymentStage, setPaymentStage] = useState(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);
  const [checkoutCouponCode, setCheckoutCouponCode] = useState('');

  // Persist demo state or load default on startup
  useEffect(() => {
    // Check local storage safely
    const storedUser = localStorage.getItem('meds10_user');
    const storedOrders = localStorage.getItem('meds10_orders');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error(e);
      }
    }
    if (storedOrders) {
      try {
        setOrders(JSON.parse(storedOrders));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Default Indian mock orders for instant admin & delivery exploration
      const initialOrders: Order[] = [
        {
          id: 'ORD-774912',
          items: [
            { medicine: MEDICINES[0], quantity: 2 }, // Cetirizine Hydrochloride
            { medicine: MEDICINES[4], quantity: 1 }  // Paracetamol
          ],
          subtotal: 1040.00,
          tax: 83.20,
          deliveryFee: 280,
          total: 1403.20,
          paymentMethod: { type: 'cod' },
          address: 'H-12, Green Park Main, New Delhi, India',
          status: 'placed',
          timestamp: new Date(Date.now() - 3 * 60000).toISOString(),
          etaMinutes: 10
        },
        {
          id: 'ORD-226490',
          items: [
            { medicine: MEDICINES[14], quantity: 1 }, // Dry-Ice Thermal Vaccine Box
            { medicine: MEDICINES[1], quantity: 1 }   // Dextromethorphan Cough Syrup
          ],
          subtotal: 1850.00,
          tax: 148.00,
          deliveryFee: 280,
          total: 2278.00,
          paymentMethod: { type: 'upi', upiId: 'priya@okhdfc' },
          address: 'Rohan Ashima, Brookfield, Bengaluru, KA, India',
          status: 'preparing',
          timestamp: new Date(Date.now() - 12 * 60000).toISOString(),
          etaMinutes: 4
        }
      ];
      setOrders(initialOrders);
      localStorage.setItem('meds10_orders', JSON.stringify(initialOrders));
    }
  }, []);

  const handleLoginSuccess = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    localStorage.setItem('meds10_user', JSON.stringify(authenticatedUser));
    setCurrentTab('catalog');
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setActiveOrder(null);
    setPaymentStage(false);
    localStorage.removeItem('meds10_user');
    setCurrentTab('catalog');
  };

  // Cart operations
  const handleAddToCart = (medicine: Medicine) => {
    setCart(prev => {
      const existing = prev.find(item => item.medicine.id === medicine.id);
      if (existing) {
        return prev.map(item => 
          item.medicine.id === medicine.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { medicine, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (medicineId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveItem(medicineId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.medicine.id === medicineId 
        ? { ...item, quantity: qty }
        : item
    ));
  };

  const handleRemoveItem = (medicineId: string) => {
    setCart(prev => prev.filter(item => item.medicine.id !== medicineId));
  };

  // Prescription approvals callback
  const handlePrescriptionApproved = (prescriptionCode: string) => {
    if (rxModalTarget) {
      setApprovedPrescriptions(prev => ({
        ...prev,
        [rxModalTarget.id]: prescriptionCode
      }));
      setRxModalTarget(null);

      // If we are currently in checkout, let developer proceed
      triggerToast(`OCR Scan Approved! Prescription token generated: ${prescriptionCode}. Added to safety registry.`);
    }
  };

  // 1-Click Medical emergency bundles
  const handleAddFeverBundle = () => {
    const items = MEDICINES.filter(m => m.id === 'm5' || m.id === 'm6' || m.id === 'm16'); // Paracetamol, Ibuprofen, Thermometer
    items.forEach(it => handleAddToCart(it));
    setCurrentTab('cart');
  };

  const handleAddColdBundle = () => {
    const items = MEDICINES.filter(m => m.id === 'm1' || m.id === 'm2' || m.id === 'm4'); // Cetirizine, Dextromethorphan, Lozenges
    items.forEach(it => handleAddToCart(it));
    setCurrentTab('cart');
  };

  const handleAddFirstAidKit = () => {
    const items = MEDICINES.filter(m => m.id === 'm15' || m.id === 'm17' || m.id === 'm18'); // Plasters, Healing Cream, Oximeter
    items.forEach(it => handleAddToCart(it));
    setCurrentTab('cart');
  };

  // Order placements
  const handleProceedToPayment = (discount: number, promo: string) => {
    setCheckoutDiscount(discount);
    setCheckoutCouponCode(promo);
    setPaymentStage(true);
  };

  const handlePaymentSuccess = (method: PaymentMethod) => {
    if (!user) return;

    const subtotal = cart.reduce((acc, item) => acc + item.medicine.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const deliveryFee = checkoutCouponCode === 'FIRSTFREE' ? 0 : 280;
    const finalTotal = Math.max(0, subtotal + tax + deliveryFee - checkoutDiscount);

    const newOrder: Order = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      items: [...cart],
      subtotal,
      tax,
      deliveryFee,
      total: finalTotal,
      paymentMethod: method,
      address: user.address,
      status: 'placed',
      timestamp: new Date().toISOString(),
      etaMinutes: 10
    };

    // Update active telemetry state & history list
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('meds10_orders', JSON.stringify(updatedOrders));
    
    setActiveOrder(newOrder);
    setCart([]);
    setPaymentStage(false);
    setCurrentTab('tracking');
  };

  // Reset tracking order to browse catalog again
  const handleStartNewOrder = () => {
    setActiveOrder(null);
    setCurrentTab('catalog');
  };

  // State modifiers for Admin & Delivery views
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => {
      const updated = prev.map(o => o.id === orderId ? { ...o, status } : o);
      localStorage.setItem('meds10_orders', JSON.stringify(updated));
      return updated;
    });

    setActiveOrder(prev => {
      if (prev && prev.id === orderId) {
        return { ...prev, status };
      }
      return prev;
    });
  };

  const handleSimulateOrder = () => {
    const names = ['Amit Sharma', 'Priya Patel', 'Sunita Rao', 'Vikram Singh'];
    const addresses = [
      'H-12, Green Park Main, New Delhi, India',
      'Flat 402, Rohan Ashima, Brookfield, Bengaluru, India',
      'Plot 99, Jubilee Hills Road 4, Hyderabad, India',
      'B/22, Juhu Heights, Juhu, Mumbai, India',
      'Salt Lake Sector 3, Kolkata, West Bengal, India'
    ];
    const randomIndex = Math.floor(Math.random() * names.length);

    // Pick 2 random medicines from the catalog
    const m1 = MEDICINES[Math.floor(Math.random() * MEDICINES.length)];
    const m2 = MEDICINES[Math.floor(Math.random() * MEDICINES.length)];

    const simulatedCart: CartItem[] = [
      { medicine: m1, quantity: Math.floor(Math.random() * 2) + 1 },
      { medicine: m2, quantity: 1 }
    ];

    const subtotal = simulatedCart.reduce((sum, item) => sum + item.medicine.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const deliveryFee = 280;
    const totalPayable = subtotal + tax + deliveryFee;

    const simulatedOrder: Order = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      items: simulatedCart,
      subtotal,
      tax,
      deliveryFee,
      total: totalPayable,
      paymentMethod: { type: Math.random() > 0.45 ? 'cod' : 'upi', upiId: `${names[randomIndex].toLowerCase().replace(' ', '')}@okaxis` },
      address: addresses[randomIndex],
      status: 'placed',
      timestamp: new Date().toISOString(),
      etaMinutes: 10
    };

    setOrders(prev => {
      const updated = [simulatedOrder, ...prev];
      localStorage.setItem('meds10_orders', JSON.stringify(updated));
      return updated;
    });
  };

  // Filter medicines
  const filteredMedicines = MEDICINES.filter(med => {
    const matchesCategory = selectedCategory === 'all' || med.category === selectedCategory;
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          med.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          med.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Top micro notifications status bar */}
      <div className="bg-emerald-950/40 border-b border-emerald-500/10 text-emerald-400 py-1.5 px-4 text-center text-xs font-mono font-bold tracking-wide shrink-0">
        📢 SYSTEM BROADCAST: SCRANTON CLINICAL GRID SECURED & ONLINE. ACTIVE DRONES: 1,482. AVG DELIVER TIME: 8.4 MINS.
      </div>

      {/* Main navigation parameters Header */}
      <Navbar 
        currentTab={paymentStage ? 'cart' : currentTab} 
        onTabChange={(tab) => {
          setPaymentStage(false);
          setCurrentTab(tab);
        }}
        user={user}
        onLogout={handleLogout}
        cart={cart}
        hasActiveOrder={activeOrder !== null}
      />

      {/* Primary body screen segment */}
      <main className="grow py-8 px-4 sm:px-6 lg:px-8">
        
        {!user ? (
          <AuthScreen onSuccess={handleLoginSuccess} />
        ) : user.role === 'admin' ? (
          <AdminPanel 
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            currentUser={user}
            onLogout={handleLogout}
            onAddMockOrder={handleSimulateOrder}
          />
        ) : user.role === 'delivery' ? (
          <DeliveryPanel 
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            currentUser={user}
            onLogout={handleLogout}
          />
        ) : (
          <div>
            
            {/* Payment checkout branch */}
            {paymentStage ? (
              <PaymentScreen 
                finalTotal={Math.max(0, cart.reduce((acc, item) => acc + item.medicine.price * item.quantity, 0) * 1.08 + (checkoutCouponCode === 'FIRSTFREE' ? 0 : 280) - checkoutDiscount)}
                onPaymentSuccess={handlePaymentSuccess}
                onBack={() => setPaymentStage(false)}
                userAddress={user.address}
              />
            ) : (
              <div>
                
                {/* Switch tab logic panels */}
                {currentTab === 'catalog' && (
                  <div className="space-y-8 animate-fadeIn">
                    
                    {/* Hero stats banner and Search bar */}
                    <div className="p-8 bg-slate-900 border border-slate-800 rounded-3xl relative overflow-hidden shadow-2xl">
                      {/* Technical visual decor elements */}
                      <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
                      <div className="absolute left-10 bottom-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

                      <div className="relative z-10 max-w-3xl">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                          Express Health Logistic Grid
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-black text-white mt-4 tracking-tight leading-none bg-clip-text">
                          High-Scale Medicine Delivery <br className="hidden sm:inline" />
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                            Guaranteed in 10 Minutes flat
                          </span>
                        </h1>

                        <p className="text-sm text-slate-400 mt-2 leading-relaxed max-w-xl">
                          Your regional micro-pharmacist hub is armed and synchronized with live drone flight paths. Add essential medical compounds underneath and watch delivery radar in real-time.
                        </p>

                        {/* Store Search */}
                        <div className="mt-6 flex flex-col sm:flex-row gap-3">
                          <div className="relative grow">
                            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                            <input
                              type="text"
                              placeholder="Search paracetamol, nasal sprays, bandages, tablets..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 text-sm text-white pl-10 pr-4 py-3 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-700"
                            />
                          </div>
                          
                          <div className="flex gap-2 shrink-0">
                            <button
                              onClick={() => { setSearchQuery('Paracetamol'); setSelectedCategory('all'); }}
                              className="px-3 py-2 border border-slate-800 hover:border-emerald-500 rounded-lg text-xs font-mono font-medium text-slate-400 hover:text-white transition-all cursor-pointer bg-slate-950"
                            >
                              Paracetamol
                            </button>
                            <button
                              onClick={() => { setSearchQuery('Nasal'); setSelectedCategory('all'); }}
                              className="px-3 py-2 border border-slate-800 hover:border-emerald-500 rounded-lg text-xs font-mono font-medium text-slate-400 hover:text-white transition-all cursor-pointer bg-slate-950"
                            >
                              Nasal
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Pan-India Pharmacy Network Widget */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                          <h2 className="text-xs font-bold tracking-wider font-mono text-white uppercase">PAN-INDIA DISPATCH HUBS (ACTIVE DETECTED: {PHARMACIES.length})</h2>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">100% HEALTH SLAS SECURED</span>
                      </div>
                      
                      {/* Grid representation of pharmacies */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {PHARMACIES.slice(0, 4).map(ph => (
                          <div key={ph.id} className="p-3 border border-slate-800 bg-slate-900/45 hover:border-emerald-500/20 rounded-2xl space-y-2.5 transition-all">
                            <div className="flex justify-between items-start">
                              <span className="text-[8px] font-mono font-bold bg-slate-950 px-1.5 py-0.5 rounded text-slate-400 uppercase">{ph.city} Station</span>
                              <span className="text-[9px] text-emerald-450 text-emerald-400 font-mono">✈ {ph.activeDrones} Drones</span>
                            </div>
                            <h3 className="text-[11px] font-bold text-slate-200 truncate">{ph.name}</h3>
                            <p className="text-[9px] text-slate-500 font-mono truncate">{ph.address}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quick Emergency 1-Click Bundles widget grid */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Flame className="w-5 h-5 text-amber-500" />
                        <h2 className="text-md font-bold tracking-wider font-mono text-white uppercase">Rapid Medical Emergency Bundles (1-Click Add)</h2>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        {/* Bundle 1 */}
                        <div className="p-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-red-500/25 transition-all">
                          <div>
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] bg-red-500/10 border border-red-500/20 text-red-400 font-mono font-bold px-2 py-0.5 rounded">Emergency Kit</span>
                              <span className="text-xs font-mono text-slate-500">₹1,658</span>
                            </div>
                            <h3 className="text-sm font-bold text-white mt-2">Severe Fever Quick-Pack</h3>
                            <p className="text-[11px] text-slate-500 mt-1 leading-normal">Paracetamol Tabs, Adv. Ibuprofen, and a high precision digital Thermometer.</p>
                          </div>
                          <button
                            onClick={handleAddFeverBundle}
                            className="mt-4 w-full py-2 bg-slate-950 hover:bg-red-500/10 text-slate-300 hover:text-red-400 font-bold border border-slate-800 hover:border-red-500/20 rounded-xl text-xs transition-all cursor-pointer font-mono"
                          >
                            ⚡ Express Add Bundle
                          </button>
                        </div>

                        {/* Bundle 2 */}
                        <div className="p-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-indigo-500/25 transition-all">
                          <div>
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono font-bold px-2 py-0.5 rounded">Cold Relief</span>
                              <span className="text-xs font-mono text-slate-500">₹1,338</span>
                            </div>
                            <h3 className="text-sm font-bold text-white mt-2">Severe Cold & Lozenges Block</h3>
                            <p className="text-[11px] text-slate-500 mt-1 leading-normal">Cetirizine Hydrochloride, Dextromethorphan suppressant, and soothe lozenges.</p>
                          </div>
                          <button
                            onClick={handleAddColdBundle}
                            className="mt-4 w-full py-2 bg-slate-950 hover:bg-indigo-500/10 text-slate-300 hover:text-indigo-400 font-bold border border-slate-800 hover:border-indigo-500/20 rounded-xl text-xs transition-all cursor-pointer font-mono"
                          >
                            ⚡ Express Add Bundle
                          </button>
                        </div>

                        {/* Bundle 3 */}
                        <div className="p-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-teal-500/25 transition-all">
                          <div>
                            <div className="flex justify-between items-start">
                              <span className="text-[10px] bg-teal-500/10 border border-teal-500/20 text-teal-400 font-mono font-bold px-2 py-0.5 rounded">First Aid</span>
                              <span className="text-xs font-mono text-slate-500">₹2,378</span>
                            </div>
                            <h3 className="text-sm font-bold text-white mt-2">Clinical First-Aid & Vital-02</h3>
                            <p className="text-[11px] text-slate-500 mt-1 leading-normal">Breathable Adhesive Bandages, Antiseptic Healing gel, and OLED Pulse Oximeter.</p>
                          </div>
                          <button
                            onClick={handleAddFirstAidKit}
                            className="mt-4 w-full py-2 bg-slate-950 hover:bg-teal-500/10 text-slate-300 hover:text-teal-400 font-bold border border-slate-800 hover:border-teal-500/20 rounded-xl text-xs transition-all cursor-pointer font-mono"
                          >
                            ⚡ Express Add Bundle
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Category Selector tabs */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-emerald-400" />
                        <h2 className="text-xs font-bold font-mono tracking-widest text-slate-500 uppercase">Browse Pharmacist Compartments</h2>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-900">
                        {CATEGORIES.map(cat => (
                          <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-4 py-2 rounded-xl text-xs font-mono font-medium tracking-wide transition-all cursor-pointer ${
                              selectedCategory === cat.id 
                                ? 'bg-emerald-400 text-slate-950 font-black shadow' 
                                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:bg-slate-805'
                            }`}
                          >
                            <span>{cat.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Medicine Grid */}
                    <div className="space-y-4">
                      {filteredMedicines.length === 0 ? (
                        <div className="text-center py-10 bg-slate-900 border border-slate-800 rounded-2xl p-6">
                          <p className="text-xs text-slate-400 font-mono">No matching medical supplies found in the current compartment search.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                          {filteredMedicines.map(med => {
                            const isAdded = cart.find(item => item.medicine.id === med.id);
                            const requiresRx = med.requiresPrescription;

                            return (
                              <div 
                                key={med.id}
                                className="bg-slate-900 border border-slate-800/80 hover:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between transition-all"
                              >
                                {/* Grasp Image Container */}
                                <div className={`h-36 ${med.image} relative flex items-center justify-center p-6 text-white font-mono font-bold text-center border-b border-slate-800/50`}>
                                  
                                  {/* Absolute float metrics */}
                                  <div className="absolute top-3 left-3 flex gap-1.5 font-mono text-[9px] font-bold">
                                    <span className="px-1.5 py-0.5 rounded bg-slate-950/80 backdrop-blur-md border border-slate-805">OTC-OK</span>
                                    {requiresRx && (
                                      <span className="px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 flex items-center gap-0.5">
                                        <ShieldAlert className="w-2.5 h-2.5" />
                                        <span>Rx</span>
                                      </span>
                                    )}
                                  </div>

                                  <div className="absolute top-3 right-3 bg-slate-950/85 backdrop-blur-md px-1.5 py-0.5 rounded text-[8px] font-mono border border-slate-800/40 text-emerald-400">
                                    ★ {med.rating}
                                  </div>

                                  <div className="filter drop-shadow text-center">
                                    <h4 className="text-[13px] font-extrabold uppercase tracking-wide leading-none">{med.name}</h4>
                                    <span className="text-[9px] opacity-75 mt-1 block">{med.dosage}</span>
                                  </div>
                                </div>

                                <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
                                  <div>
                                    <div className="flex justify-between items-start gap-2">
                                      <h3 className="text-xs font-bold text-white line-clamp-1">{med.name}</h3>
                                      <span className="text-[13px] font-mono font-bold text-emerald-400">₹{med.price.toFixed(2)}</span>
                                    </div>
                                    <span className="text-[10px] text-slate-500 font-mono mt-0.5 block font-semibold">{med.genericName}</span>
                                    
                                    <p className="text-[11px] text-slate-400 leading-normal mt-2 line-clamp-3">
                                      {med.description}
                                    </p>
                                  </div>

                                  <div className="border-t border-slate-800/60 pt-3 flex items-center justify-between gap-3">
                                    <div className="text-[10px] text-slate-500 font-mono leading-none">
                                      <span>REGIONAL LIMIT:</span>
                                      <strong className="text-slate-300 block mt-0.5 font-bold">IN STOCK✓</strong>
                                    </div>

                                    <button
                                      onClick={() => handleAddToCart(med)}
                                      className="px-3.5 py-2 font-mono text-[10px] font-bold text-slate-950 hover:scale-103 bg-emerald-400 hover:bg-emerald-300 active:scale-97 transition-all rounded-xl cursor-pointer flex items-center gap-1 shadow-[0_0_10px_rgba(52,211,153,0.15)]"
                                    >
                                      <span>+ Dispatch Add</span>
                                      {isAdded && (
                                        <span className="bg-slate-950 text-emerald-400 h-3.5 w-3.5 rounded-full flex items-center justify-center font-bold font-sans text-[8px]">
                                          {isAdded.quantity}
                                        </span>
                                      )}
                                    </button>
                                  </div>
                                </div>

                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Footer instructions block */}
                    <div className="pt-8 border-t border-slate-900 text-center space-y-2">
                      <div className="flex justify-center gap-6 text-xs text-slate-500 font-mono">
                        <span>© 2026 Meds10 Clinical Logistics.</span>
                        <span>• Scranton Division</span>
                      </div>
                      <p className="text-[10px] text-slate-600 max-w-lg mx-auto leading-normal">
                        Meds10 operates high-grade FDA-compliant pharmaceutical handling micro-stores. Medical consultations should be sought for persistent health constraints. Verified matching OCR is mandatory for prescription molecules.
                      </p>
                    </div>

                  </div>
                )}

                {currentTab === 'cart' && (
                  <CartScreen 
                    cart={cart}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveItem={handleRemoveItem}
                    onProceedToPayment={handleProceedToPayment}
                    userAddress={user.address}
                    onVerifyPrescription={(id, name) => setRxModalTarget({ id, name })}
                    approvedPrescriptions={approvedPrescriptions}
                  />
                )}

                {currentTab === 'tracking' && activeOrder && (
                  <TrackingScreen 
                    order={activeOrder}
                    onNewOrder={handleStartNewOrder}
                    userPhone={user.phone}
                  />
                )}

                {currentTab === 'wallet' && (
                  <WalletScreen 
                    user={user}
                    orders={orders}
                  />
                )}

              </div>
            )}

          </div>
        )}

      </main>

      {/* Prescription Scanning UI laser popup modal */}
      {rxModalTarget && (
        <PrescriptionUploadModal 
          medicineName={rxModalTarget.name}
          onClose={() => setRxModalTarget(null)}
          onApprove={handlePrescriptionApproved}
        />
      )}

      {/* Global Clinical Toast Notification */}
      {toastMessage && (
        <div id="global-toast" className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-emerald-500/45 shadow-[0_0_25px_rgba(52,211,153,0.3)] text-white text-xs font-bold font-mono py-3.5 px-5 rounded-2xl flex items-center gap-2.5 animate-bounce">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
