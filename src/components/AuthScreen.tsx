import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Sparkles, AlertCircle, ArrowRight, Lock, Shield, Truck } from 'lucide-react';
import { User as UserType } from '../types';

interface AuthScreenProps {
  onSuccess: (user: UserType) => void;
}

export default function AuthScreen({ onSuccess }: AuthScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState<'customer' | 'admin' | 'delivery'>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Automatically pre-fill based on role
  const handleRoleChange = (selectedRole: 'customer' | 'admin' | 'delivery') => {
    setRole(selectedRole);
    setError('');
    if (selectedRole === 'admin') {
      setName('Dr. Aarav Patel');
      setEmail('gyanendraray500@gmail.com');
      setPhone('+91 98765 43210');
      setAddress('Apollo Pharmacy Hub - Mumbai South, MH, India');
      setPassword('@gyanu123');
    } else if (selectedRole === 'delivery') {
      setName('Rajesh Kumar');
      setEmail('raygyan0909@gmail.com');
      setPhone('+91 87654 32109');
      setAddress('Medplus Dispatch Corner - Indiranagar, Bengaluru, KA, India');
      setPassword('@gyanu123');
    } else {
      setName('');
      setEmail('');
      setPhone('');
      setAddress('');
      setPassword('');
    }
  };

  const handleQuickDemo = (demoRole: 'customer' | 'admin' | 'delivery') => {
    if (demoRole === 'admin') {
      onSuccess({
        name: 'Dr. Aarav Patel (Admin)',
        email: 'gyanendraray500@gmail.com',
        phone: '+91 98765 43210',
        address: 'National Health Command, New Delhi, India',
        role: 'admin'
      });
    } else if (demoRole === 'delivery') {
      onSuccess({
        name: 'Rajesh Kumar (Drone Rider)',
        email: 'raygyan0909@gmail.com',
        phone: '+91 87654 32109',
        address: 'Medplus Hub - Koramangala, Bengaluru, KA, India',
        role: 'delivery'
      });
    } else {
      onSuccess({
        name: 'Michael Scott',
        email: 'michael.scott@dundermifflin.com',
        phone: '+91 95550 14382',
        address: 'A-24, Sector 62, Noida, NCR, India',
        role: 'customer'
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isSignUp) {
      if (!name || !email || !phone || !address || !password) {
        setError('Please fill out all fields for secure medical dispatch setup.');
        return;
      }
      if (!email.includes('@')) {
        setError('Please enter a valid medical account email.');
        return;
      }
      if (phone.length < 8) {
        setError('Please enter a valid diagnostic contact number.');
        return;
      }
    } else {
      if (!email || !password) {
        setError('Please enter both your registered medical ID and password.');
        return;
      }
      // Verify exact credentials for Admin and Courier roles
      if (role === 'admin') {
        if (email !== 'gyanendraray500@gmail.com' || password !== '@gyanu123') {
          setError('Access Denied. Invalid Admin Email or Gateway Password.');
          return;
        }
      } else if (role === 'delivery') {
        if (email !== 'raygyan0909@gmail.com' || password !== '@gyanu123') {
          setError('Access Denied. Invalid Courier Email or Gateway Password.');
          return;
        }
      }
    }

    // Success response
    onSuccess({
      name: name || (role === 'admin' ? 'Dr. Aarav Patel (Admin)' : role === 'delivery' ? 'Rajesh Kumar (Drone Rider)' : 'Aesthetic Patient'),
      email: email || (role === 'admin' ? 'gyanendraray500@gmail.com' : role === 'delivery' ? 'raygyan0909@gmail.com' : 'patient@meds10.in'),
      phone: phone || '+91 99999 88888',
      address: address || 'Connaught Place, New Delhi, India',
      role: role
    });
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid md:grid-cols-12 gap-0 overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl relative">
        
        {/* Left column: Visual branding with futuristic text */}
        <div className="md:col-span-5 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-8 flex flex-col justify-between relative overflow-hidden border-r border-slate-800">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-mono mb-6">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              10-Minute India Clinical Grid
            </div>
            
            <h2 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
              Meds10 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                Pan-India Grid
              </span>
            </h2>
            
            <p className="mt-4 text-xs text-slate-400 leading-relaxed">
              Experience the future of healthcare logistics. Micro-fulfillment pharmacist hubs coupled with neural dispatch deliver cold-chain critical medicines to your doorstep in minutes.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/60 relative z-10">
            <span className="text-[10px] font-mono font-bold text-slate-500 tracking-wider block uppercase mb-3">Quick Launch Terminals</span>
            
            <div className="space-y-2">
              <button
                onClick={() => handleQuickDemo('customer')}
                className="w-full py-2 px-3 rounded-xl font-medium text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/25 active:scale-95 transition-all text-xs flex items-center justify-between cursor-pointer font-sans"
              >
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>Demo Patient Panel</span>
                </span>
                <ArrowRight className="w-3 h-3" />
              </button>

              <button
                onClick={() => handleQuickDemo('admin')}
                className="w-full py-2 px-3 rounded-xl font-medium text-indigo-400 bg-indigo-500/5 hover:bg-indigo-500/10 border border-indigo-500/25 active:scale-95 transition-all text-xs flex items-center justify-between cursor-pointer font-sans"
              >
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Demo Pharmacy Admin</span>
                </span>
                <ArrowRight className="w-3 h-3" />
              </button>

              <button
                onClick={() => handleQuickDemo('delivery')}
                className="w-full py-2 px-3 rounded-xl font-medium text-cyan-400 bg-cyan-500/5 hover:bg-cyan-500/10 border border-cyan-500/25 active:scale-95 transition-all text-xs flex items-center justify-between cursor-pointer font-sans"
              >
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5" />
                  <span>Demo Courier Terminal</span>
                </span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Right column: Beautiful secure Signup card */}
        <div className="md:col-span-7 bg-slate-900/40 p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="text-2xl font-bold font-sans text-white">
              {isSignUp ? 'Create Emergency Account' : 'Gateway Verification'}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Select your role mode and verify credentials to enter the clinical grid.
            </p>
          </div>

          {/* Role selector selector tabs */}
          <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1 rounded-2xl border border-slate-800/80 mb-6">
            <button
              type="button"
              onClick={() => handleRoleChange('customer')}
              className={`py-2 px-1 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex flex-col items-center gap-1 ${
                role === 'customer'
                  ? 'bg-emerald-400 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Patient</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('admin')}
              className={`py-2 px-1 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex flex-col items-center gap-1 ${
                role === 'admin'
                  ? 'bg-indigo-550 bg-indigo-500 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Admin</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('delivery')}
              className={`py-2 px-1 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex flex-col items-center gap-1 ${
                role === 'delivery'
                  ? 'bg-cyan-400 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>Courier</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-950/40 border border-red-500/30 text-red-200 rounded-xl text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {isSignUp && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    {role === 'customer' ? 'Patient Full Name' : role === 'admin' ? 'Officer Full Name' : 'Rider Full Name'}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder={role === 'customer' ? 'Michael Scott' : role === 'admin' ? 'Dr. Aarav Patel' : 'Rajesh Kumar'}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-sm text-white pl-10 pr-3 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-600 font-medium"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Emergency Mobile</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="tel"
                      placeholder="+91 99999 88888"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-sm text-white pl-10 pr-3 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-600 font-medium"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="relative">
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Medical ID / E-Mail Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  placeholder={role === 'customer' ? 'michael@dundermifflin.com' : role === 'admin' ? 'gyanendraray500@gmail.com' : 'raygyan0909@gmail.com'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-sm text-white pl-10 pr-3 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-600 font-medium"
                />
              </div>
            </div>

            {isSignUp && (
              <div className="relative">
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  {role === 'customer' ? 'Home Delivery Coordinates' : 'Active Duty Dispatch Hub'}
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Connaught Place, New Delhi, India"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-sm text-white pl-10 pr-3 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-600 font-medium"
                  />
                </div>
              </div>
            )}

            <div className="relative">
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Secured Gateway Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-sm text-white pl-10 pr-3 py-2.5 rounded-xl focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-600"
                />
              </div>
            </div>

            {!isSignUp && (role === 'admin' || role === 'delivery') && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/85 text-[11px] font-mono leading-relaxed space-y-1">
                <span className="text-[10px] text-slate-500 block uppercase font-bold">Authorized Grid Credentials</span>
                {role === 'admin' ? (
                  <div className="text-slate-300">
                    <span className="text-indigo-400">Admin Email:</span> <strong className="text-white select-all">gyanendraray500@gmail.com</strong><br />
                    <span className="text-indigo-400">Password:</span> <strong className="text-white select-all">@gyanu123</strong>
                  </div>
                ) : (
                  <div className="text-slate-300">
                    <span className="text-cyan-400">Courier Email:</span> <strong className="text-white select-all">raygyan0909@gmail.com</strong><br />
                    <span className="text-cyan-400">Password:</span> <strong className="text-white select-all">@gyanu123</strong>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-3 mt-4 rounded-xl font-bold text-slate-950 active:scale-98 hover:brightness-110 transition-all font-sans cursor-pointer text-sm ${
                role === 'admin' 
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]' 
                  : role === 'delivery' 
                  ? 'bg-gradient-to-r from-cyan-400 to-sky-500' 
                  : 'bg-gradient-to-r from-emerald-500 to-teal-500'
              }`}
            >
              {isSignUp 
                ? `Activate Express ${role === 'admin' ? 'Admin' : role === 'delivery' ? 'Courier' : 'Patient'} Profile` 
                : `Log In securely as ${role.toUpperCase()}`}
            </button>
          </form>

          <div className="mt-6 text-center text-xs">
            <span className="text-slate-500">
              {isSignUp ? 'Already registered on Meds10?' : 'Emergency setup needed?'}
            </span>{' '}
            <button
              onClick={() => {
                setError('');
                setIsSignUp(!isSignUp);
              }}
              className="text-emerald-400 hover:text-emerald-300 font-medium underline cursor-pointer"
            >
              {isSignUp ? 'Log in into existing profile' : 'Create new profile'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
