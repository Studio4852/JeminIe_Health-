import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, AlertCircle, CheckSquare, Square, Mail, Lock, User } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (username: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  // Login State
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [language, setLanguage] = useState('English');
  const [hasConsented, setHasConsented] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    setIsLoading(true);

    setTimeout(() => {
      // Mock validation
      const isValid = true; 

      if (isValid) {
        // Use the appropriate name based on mode
        const displayName = isLogin ? (loginIdentifier || 'Faduka') : regName;
        onLogin(displayName);
        setFailedAttempts(0);
      } else {
        const newAttempts = failedAttempts + 1;
        setFailedAttempts(newAttempts);
        if (newAttempts >= 3) {
          setIsLocked(true);
          setTimeout(() => {
             setIsLocked(false);
             setFailedAttempts(0);
          }, 30000);
        }
      }
      setIsLoading(false);
    }, 1500);
  };

  const toggleMode = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLogin(!isLogin);
    // Reset fields
    setLoginIdentifier('');
    setLoginPassword('');
    setRegName('');
    setRegEmail('');
    setRegPassword('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-br from-violet-600 to-fuchsia-600 z-0 rounded-b-[40px]"></div>
      <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full blur-xl z-0"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl z-0"></div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl z-10 overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="p-8 pb-6">
          <div className="w-16 h-16 bg-violet-50 rounded-2xl flex items-center justify-center mb-6 mx-auto text-violet-600 shadow-sm">
             {isLogin ? <span className="font-bold text-2xl">J</span> : <ShieldCheck size={32} />}
          </div>
          
          <h1 className="text-2xl font-bold text-center text-slate-800 mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-center text-slate-500 text-sm mb-8">
            {isLogin 
              ? 'Sign in to manage your health and rewards' 
              : 'Sign up to start your health journey'}
          </p>

          {isLocked && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg flex items-center gap-2 text-red-700 text-sm">
              <AlertCircle size={16} />
              <span>Account locked due to failed attempts. Please try again in 30s.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isLogin ? (
              // Login Fields
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Email or ID</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 transition font-medium disabled:opacity-50"
                      placeholder="e.g. faduka@example.com"
                      disabled={isLocked}
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                    <input 
                      type="password" 
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 transition font-medium disabled:opacity-50"
                      placeholder="••••••••"
                      disabled={isLocked}
                      required
                    />
                  </div>
                  <div className="text-right mt-1">
                     <a href="#" className="text-xs text-violet-600 hover:underline">Forgot password?</a>
                  </div>
                </div>
              </>
            ) : (
              // Registration Fields
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Full Name</label>
                  <input 
                    type="text" 
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 transition font-medium"
                    placeholder="e.g. Fadeke Adewale"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                    <input 
                      type="email" 
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 transition font-medium"
                      placeholder="name@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Create Password</label>
                  <div className="relative">
                     <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                     <input 
                      type="password" 
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 transition font-medium"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Preferred Language</label>
                    <select 
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                    >
                      <option>English</option>
                      <option>Yoruba</option>
                      <option>Hausa</option>
                      <option>Igbo</option>
                    </select>
                </div>

                {/* Consent Checkbox */}
                <div 
                  className="flex items-start gap-3 p-3 bg-violet-50 rounded-xl cursor-pointer mt-2"
                  onClick={() => setHasConsented(!hasConsented)}
                >
                  <div className={`mt-0.5 ${hasConsented ? 'text-violet-600' : 'text-slate-400'}`}>
                    {hasConsented ? <CheckSquare size={20} /> : <Square size={20} />}
                  </div>
                  <p className="text-xs text-slate-600 leading-snug">
                    I agree to share my medication adherence and health data with my pharmacy for better care monitoring.
                  </p>
                </div>
              </>
            )}

            <button 
              type="submit" 
              disabled={isLoading || isLocked || (!isLogin && !hasConsented)}
              className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 disabled:from-slate-300 disabled:to-slate-400 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-violet-500/30 transition-all flex items-center justify-center gap-2 group mt-6"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
        
        <div className="bg-slate-50 p-4 text-center border-t border-slate-100">
          <p className="text-xs text-slate-500">
            {isLogin ? 'New to Jemine?' : 'Already have an account?'}
            <button 
              onClick={toggleMode} 
              className="text-violet-600 font-bold hover:underline ml-1"
            >
              {isLogin ? 'Create Account' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>

      <div className="mt-8 text-center z-10">
        <p className="text-slate-400 text-xs">Protected by HIPAA compliant security</p>
      </div>
    </div>
  );
};

export default LoginScreen;