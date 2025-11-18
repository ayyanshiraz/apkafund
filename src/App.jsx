import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, TrendingUp, Building2, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Handle the loading sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5500); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-slate-900 min-h-screen text-white overflow-hidden selection:bg-emerald-500 selection:text-white font-sans">
      <AnimatePresence mode='wait'>
        {isLoading ? (
          <Preloader key="loader" />
        ) : (
          <MainContent key="content" />
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- COMPONENT: THE HYPE PRE-LOADER --- */
function Preloader() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => (prev < 100 ? prev + 1 : 100));
    }, 50); 
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden"
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="relative z-10 mix-blend-difference">
        <h1 className="text-9xl font-bold text-white tracking-tighter">
          {count}%
        </h1>
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 w-full whitespace-nowrap opacity-100"> 
        <motion.div 
          className="inline-block text-[12rem] font-black text-slate-800/80 uppercase tracking-tighter leading-none"
          animate={{ x: [0, -2000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          ApkaFund • Coming Soon • ApkaFund • Coming Soon • ApkaFund • Coming Soon •
        </motion.div>
      </div>
    </motion.div>
  );
}

/* --- COMPONENT: THE MAIN LANDING PAGE --- */
function MainContent() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const [loadingJoin, setLoadingJoin] = useState(false);

  const handleJoin = () => {
    if (!email || !email.includes('@')) return; // Basic validation
    
    setLoadingJoin(true);
    
    // Simulate network request
    setTimeout(() => {
      setLoadingJoin(false);
      setJoined(true);
      setEmail('');
    }, 1500);
  };

  return (
    <motion.div 
      className="relative min-h-screen flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      {/* Floating COMING SOON Bar */}
      <div className="w-full flex justify-center absolute top-0 z-50 pointer-events-none">
        <motion.div 
          initial={{ y: -100 }}
          animate={{ y: [0, 40, 0] }} // Moves down 40px and back up
          transition={{ 
            repeat: Infinity, 
            duration: 4, // Slow speed (4 seconds per loop)
            ease: "easeInOut" 
          }}
          className="bg-emerald-500 text-slate-900 font-extrabold px-8 py-3 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.6)] tracking-widest border-2 border-white mt-6"
        >
          COMING SOON
        </motion.div>
      </div>
      
      {/* Ambient Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-600/20 rounded-full blur-[120px] -z-10 animate-pulse" />

      <div className="max-w-6xl mx-auto px-6 py-10 relative z-40 flex-1 flex flex-col justify-center">
        
        {/* Brand Header */}
        <nav className="flex justify-between items-center mb-12 mt-20">
           <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.5)]">
              <span className="text-slate-900 font-bold">A</span>
            </div>
            ApkaFund
          </div>
        </nav>

        {/* Hero Section */}
        <main className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-emerald-400 text-xs font-semibold mb-6 border border-slate-700">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Pakistan's First Unified Fund Aggregator
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight">
              All Mutual Funds. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-emerald-400 animate-gradient bg-300%">
                One Platform.
              </span>
            </h1>

            <p className="text-lg text-slate-400 mb-8 leading-relaxed max-w-lg">
              Stop juggling apps. We unite <span className="text-white font-semibold">Meezan, UBL, MCB, & HBL</span> funds into a single, high-speed dashboard. 
            </p>

            {/* Interactive Email Form */}
            <div className="h-20"> {/* Fixed height container to prevent layout jump */}
              {!joined ? (
                <div className="group flex flex-col sm:flex-row gap-3 max-w-md relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                  <input 
                    type="email" 
                    placeholder="Enter your email..." 
                    className="relative flex-1 bg-slate-900 border border-slate-700 text-white px-4 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all z-10 placeholder:text-slate-600"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loadingJoin}
                  />
                  <motion.button 
                    onClick={handleJoin}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={loadingJoin}
                    className="relative bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold px-8 py-4 rounded-lg transition-colors flex items-center justify-center gap-2 z-10 shadow-[0_0_20px_rgba(16,185,129,0.4)] disabled:opacity-70"
                  >
                    {loadingJoin ? <Loader2 className="animate-spin" /> : <>Join Waitlist <ArrowRight size={18} /></>}
                  </motion.button>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-6 py-4 rounded-lg flex items-center gap-3 max-w-md"
                >
                  <div className="bg-emerald-500 rounded-full p-1 text-slate-900">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-white">Success! You're on the list.</p>
                    <p className="text-xs opacity-80">We'll notify you when we launch.</p>
                  </div>
                </motion.div>
              )}
            </div>

            <p className="text-xs text-slate-500 mt-4 ml-1 flex items-center gap-2">
               <Loader2 size={12} className="animate-spin" /> 74 people joined in the last hour
            </p>
          </motion.div>

          {/* Right Visuals (3D Tilt Cards) */}
          <motion.div 
             className="relative grid gap-5"
          >
             {[ 
               { icon: <Building2 />, title: "Unified Banking", text: "Connect 20+ Pakistani banks instantly.", delay: 0.4 },
               { icon: <TrendingUp />, title: "Real-time Growth", text: "Track daily profits across all funds.", delay: 0.5 },
               { icon: <ShieldCheck />, title: "SECP Regulated", text: "Fully compliant and secure architecture.", delay: 0.6 }
             ].map((item, i) => (
               <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: item.delay, duration: 0.5 }}
                whileHover={{ scale: 1.02, x: 10, backgroundColor: "rgba(30, 41, 59, 0.8)" }}
                className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-5 rounded-2xl flex items-center gap-5 cursor-pointer group transition-all shadow-lg"
               >
                 <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-emerald-400 group-hover:text-white group-hover:bg-emerald-500 transition-all duration-300">
                   {item.icon}
                 </div>
                 <div>
                   <h3 className="text-lg font-bold text-white">{item.title}</h3>
                   <p className="text-sm text-slate-400 group-hover:text-slate-300">{item.text}</p>
                 </div>
               </motion.div>
             ))}
          </motion.div>
        </main>
      </div>
      
      {/* Bottom CSS for Gradient Text Animation */}
      <style>{`
        .bg-300% { background-size: 300% auto; }
        @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        .animate-gradient { animation: gradient 4s ease infinite; }
      `}</style>
    </motion.div>
  );
}

export default App;