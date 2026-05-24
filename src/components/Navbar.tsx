import { ShoppingBag, Navigation2, Compass, LogOut, Wallet, Sparkles, UserCheck } from 'lucide-react';
import { User, CartItem } from '../types';

interface NavbarProps {
  currentTab: 'catalog' | 'cart' | 'tracking' | 'wallet';
  onTabChange: (tab: 'catalog' | 'cart' | 'tracking' | 'wallet') => void;
  user: User | null;
  onLogout: () => void;
  cart: CartItem[];
  hasActiveOrder: boolean;
}

export default function Navbar({
  currentTab,
  onTabChange,
  user,
  onLogout,
  cart,
  hasActiveOrder
}: NavbarProps) {
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Left Branding cross */}
        <div className="flex items-center gap-2.5">
          <div 
            onClick={() => onTabChange('catalog')}
            className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-lg cursor-pointer transform hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(52,211,153,0.15)]"
          >
            <div className="relative">
              <span>M</span>
              <span className="absolute -top-1 -right-1.5 h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-white font-extrabold text-base tracking-tight font-sans leading-none">Meds10</span>
              <span className="text-[10px] font-mono font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-1.5 py-0.5 rounded">10 MIN</span>
            </div>
            <span className="text-[10px] font-mono text-slate-500 tracking-wider font-medium uppercase mt-0.5 block">Rapid Dispatch Grid</span>
          </div>
        </div>

        {/* Center: Interactive Tabs */}
        {user && (
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 border border-slate-800/80 p-1.5 rounded-2xl">
            <button
              onClick={() => onTabChange('catalog')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                currentTab === 'catalog' 
                  ? 'bg-emerald-400 text-slate-950 font-black' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Essentials Shelf
            </button>

            <button
              onClick={() => onTabChange('cart')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                currentTab === 'cart' 
                  ? 'bg-emerald-400 text-slate-950 font-black' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <span>Rapid Cart</span>
              {totalCartItems > 0 && (
                <span className={`h-4.5 min-w-4.5 px-1 rounded-full text-[9px] font-bold font-sans flex items-center justify-center ${
                  currentTab === 'cart' ? 'bg-slate-950 text-emerald-400' : 'bg-emerald-400 text-slate-950'
                }`}>
                  {totalCartItems}
                </span>
              )}
            </button>

            <button
              onClick={() => onTabChange('tracking')}
              disabled={!hasActiveOrder}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                !hasActiveOrder 
                  ? 'opacity-30 cursor-not-allowed text-slate-600' 
                  : currentTab === 'tracking'
                  ? 'bg-emerald-400 text-slate-950 font-black cursor-pointer'
                  : 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/5 cursor-pointer relative'
              }`}
            >
              {hasActiveOrder && (
                <span className="flex h-1.5 w-1.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
                </span>
              )}
              <span>Radar Tracker</span>
            </button>

            <button
              onClick={() => onTabChange('wallet')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                currentTab === 'wallet' 
                  ? 'bg-emerald-400 text-slate-950 font-black' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Wallet className="w-3.5 h-3.5" />
              <span>Wallets</span>
            </button>
          </nav>
        )}

        {/* Right side user interface */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden lg:flex flex-col items-end">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{user.name}</span>
                </div>
                <span className="text-[9px] font-mono text-slate-500 mr-0.5 truncate max-w-[130px]">{user.address.split(',')[0]}</span>
              </div>
              
              {/* Profile icon bubble trigger */}
              <div 
                onClick={() => onTabChange('wallet')}
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-md flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
              >
                <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-white font-mono text-[10px] font-bold">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>

              {/* Mobile quick-action tracking indicator */}
              <button
                onClick={onLogout}
                className="p-2 text-slate-500 hover:text-red-400 bg-slate-900 border border-slate-800 hover:border-red-500/20 rounded-xl transition-all cursor-pointer hidden sm:flex text-xs"
                title="Log Out Protocol"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>SECURED HUB CONNECTED</span>
            </div>
          )}
        </div>

      </div>

      {/* Mobile Sticky Tab bar at bottom */}
      {user && (
        <div className="md:hidden w-full bg-slate-950 border-t border-slate-800 grid grid-cols-4 p-1.5 gap-1 text-center shrink-0">
          <button
            onClick={() => onTabChange('catalog')}
            className={`py-2 rounded-xl text-[10px] font-mono font-bold uppercase transition-all whitespace-nowrap ${
              currentTab === 'catalog' ? 'bg-emerald-400 text-slate-950 font-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            Store
          </button>
          <button
            onClick={() => onTabChange('cart')}
            className={`py-2 rounded-xl text-[10px] font-mono font-bold uppercase transition-all flex items-center justify-center gap-1.5 ${
              currentTab === 'cart' ? 'bg-emerald-400 text-slate-950 font-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Cart</span>
            {totalCartItems > 0 && (
              <span className="bg-emerald-500 text-white rounded-full text-[8px] h-4 min-w-4 px-1 flex items-center justify-center">
                {totalCartItems}
              </span>
            )}
          </button>
          <button
            onClick={() => onTabChange('tracking')}
            disabled={!hasActiveOrder}
            className={`py-2 rounded-xl text-[10px] font-mono font-bold uppercase transition-all ${
              !hasActiveOrder 
                ? 'opacity-20 text-slate-600' 
                : currentTab === 'tracking'
                ? 'bg-emerald-400 text-slate-950 font-black'
                : 'text-emerald-400 animate-pulse font-extrabold'
            }`}
          >
            Tracker
          </button>
          <button
            onClick={() => onTabChange('wallet')}
            className={`py-2 rounded-xl text-[10px] font-mono font-bold uppercase transition-all ${
              currentTab === 'wallet' ? 'bg-emerald-400 text-slate-950 font-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            Wallet
          </button>
        </div>
      )}

    </header>
  );
}
