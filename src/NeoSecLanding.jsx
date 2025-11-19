import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Shield, Cpu, Network, ChevronRight, ArrowUpRight, Activity, Lock, Globe, Eye } from 'lucide-react';

// --- Utility Components ---

const NoiseOverlay = () => (
  <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.07] mix-blend-overlay" 
       style={{ 
         backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
         transform: 'translateZ(0)'
       }} 
  />
);

const ScanLine = () => (
  <div className="pointer-events-none fixed inset-0 z-40 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))]" 
       style={{ backgroundSize: '100% 2px, 3px 100%' }}
  />
);

const TypewriterText = ({ text, speed = 50 }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return <span className="font-mono">{displayedText}</span>;
};

// --- Custom Animated Icons ---

const AnimatedLock = () => (
  <div className="relative w-16 h-16 mx-auto group-hover:scale-105 transition-transform duration-300">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-stone-300">
      {/* Lock Body */}
      <rect x="5" y="11" width="14" height="10" className="fill-stone-950/50" />
      
      {/* Shackle - The animated part */}
      <path 
        d="M8 11V7a4 4 0 1 1 8 0v4" 
        className="transition-all duration-500 ease-out -translate-y-2 group-hover:translate-y-0"
        style={{ transformOrigin: 'top' }}
      />
      
      {/* Keyhole */}
      <circle cx="12" cy="16" r="1" className="fill-current" />
    </svg>
  </div>
);

const AnimatedShield = () => (
  <div className="relative w-16 h-16 mx-auto">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-stone-300">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" className="fill-stone-950/50" />
      
      {/* Scanning Line */}
      <line x1="4" y1="5" x2="20" y2="5" className="opacity-0 group-hover:opacity-100 group-hover:animate-[scan_2s_ease-in-out_infinite] text-stone-100" />
      <line x1="4" y1="8" x2="20" y2="8" className="opacity-0 group-hover:opacity-50 group-hover:animate-[scan_2s_ease-in-out_infinite_0.2s] text-stone-100" />
    </svg>
  </div>
);

const MatrixRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const chars = '01';
    const fontSize = 10;
    const columns = canvas.width / fontSize;
    const drops = new Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(12, 10, 9, 0.2)'; // Very dark fade for trail
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#44403c'; // Dark stone color text
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full opacity-30" />;
};


// --- Main App Component ---

export default function NeoSecLanding() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0c0a09] text-stone-300 font-mono selection:bg-stone-700 selection:text-white overflow-x-hidden">
      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
        .dither-bg {
          background-image: radial-gradient(#292524 1px, transparent 1px);
          background-size: 4px 4px;
        }
      `}</style>

      <NoiseOverlay />
      <ScanLine />

      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 border-b border-stone-800 transition-all duration-300 ${scrolled ? 'bg-[#0c0a09]/90 backdrop-blur-sm py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-4 h-4 bg-stone-100 group-hover:rotate-45 transition-transform duration-300"></div>
            <span className="text-lg font-bold tracking-tighter text-stone-100">NEO<span className="text-stone-500">SEC</span></span>
          </div>
          
          <div className="hidden md:flex gap-8 text-xs tracking-widest uppercase">
            {['Protocol', 'Solutions', 'Intelligence', 'Login'].map((item) => (
              <a key={item} href="#" className="hover:text-white relative group">
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-stone-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <button className="bg-stone-100 text-black px-5 py-2 text-xs font-bold hover:bg-stone-300 transition-colors uppercase tracking-wider flex items-center gap-2 group">
            Get Access
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-4 border-b border-stone-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Hero Text */}
          <div className="lg:col-span-7 flex flex-col justify-center z-10">
            <div className="mb-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-stone-500 border border-stone-800 px-3 py-1 w-fit">
              <span className="w-1.5 h-1.5 bg-green-900 animate-pulse"></span>
              System Status: Secure
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-stone-100 leading-[0.9] tracking-tighter mb-8">
              AUTONOMOUS <br/>
              <span className="text-stone-600">DEFENSE</span> <br/>
              FRAMEWORK
            </h1>
            
            <p className="text-sm md:text-base text-stone-400 max-w-md leading-relaxed mb-10 border-l-2 border-stone-800 pl-4">
              The next generation of cybersecurity. AI-driven threat detection with 
              zero-latency response protocols. Minimal footprint. Maximum security.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-stone-100 text-black px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-stone-300 transition-colors flex items-center gap-3">
                Deploy Sentinel <ChevronRight className="w-4 h-4" />
              </button>
              <button className="border border-stone-700 text-stone-300 px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors">
                View Documentation
              </button>
            </div>
          </div>

          {/* Hero Visual - Code Block */}
          <div className="lg:col-span-5 relative min-h-[300px] border border-stone-800 bg-stone-950/50 p-1">
            <div className="absolute top-0 left-0 w-full h-6 bg-stone-900 border-b border-stone-800 flex items-center px-2 gap-2">
              <div className="w-2 h-2 bg-stone-700"></div>
              <div className="w-2 h-2 bg-stone-700"></div>
              <span className="ml-auto text-[9px] text-stone-600 uppercase">monitor_v2.sh</span>
            </div>
            <div className="pt-8 px-4 pb-4 h-full overflow-hidden relative">
              <div className="absolute inset-0 z-0">
                <MatrixRain />
              </div>
              <div className="relative z-10 space-y-2 text-xs text-stone-500 font-mono leading-tight mix-blend-screen">
                <p>{'>'} INIT_SEQUENCE_START</p>
                <p>{'>'} LOADING NEURAL_NETWORKS...</p>
                <p className="text-stone-300">{'>'} [SUCCESS] CORE LOADED</p>
                <p>{'>'} ESTABLISHING SECURE TUNNEL...</p>
                <p>{'>'} ANALYZING TRAFFIC PATTERNS</p>
                <p className="flex gap-2">
                  {'>'} SCANNING: 
                  <span className="text-stone-100 animate-pulse">██████████ 100%</span>
                </p>
                <div className="mt-4 border-t border-dashed border-stone-800 pt-2 opacity-50">
                  {Array.from({ length: 6 }).map((_, i) => (
                     <p key={i} className="truncate opacity-70">{`0x${Math.random().toString(16).substr(2, 12)}...`}</p>
                  ))}
                </div>
                <p className="mt-4 text-stone-100">{'>'} AWAITING COMMAND<span className="animate-blink">_</span></p>
              </div>
            </div>
            
            {/* Decorative Corners */}
            <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-stone-500"></div>
            <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-stone-500"></div>
          </div>

        </div>
      </header>

      {/* Bento Grid Section */}
      <section className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12 border-b border-stone-900 pb-4">
             <h2 className="text-2xl font-bold text-stone-100 uppercase tracking-widest">
               Core Modules
             </h2>
             <span className="text-[10px] text-stone-600 font-mono uppercase">v.2.0.4-stable</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
            
            {/* Card 1: Zero Trust (Lock) */}
            <div className="group relative md:col-span-1 bg-[#110f0e] border border-stone-800 p-6 flex flex-col justify-between hover:border-stone-500 transition-colors duration-500 overflow-hidden">
              <div className="absolute inset-0 dither-bg opacity-20 pointer-events-none"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-stone-200 uppercase">Zero Trust</h3>
                  <Lock className="w-4 h-4 text-stone-600 group-hover:text-stone-100 transition-colors" />
                </div>
                <p className="text-xs text-stone-500 leading-relaxed max-w-[80%]">
                  Identity verification at every protocol layer. Nothing is trusted.
                </p>
              </div>
              <div className="relative z-10 flex justify-center items-center flex-grow mt-4">
                <AnimatedLock />
              </div>
            </div>

            {/* Card 2: Threat Intelligence (Map/Globe) */}
            <div className="group relative md:col-span-2 bg-[#110f0e] border border-stone-800 p-6 flex flex-row items-center justify-between hover:border-stone-500 transition-colors duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-[0.03] pointer-events-none"></div>
              <div className="relative z-10 w-1/2">
                <div className="inline-block px-2 py-1 border border-stone-800 text-[9px] uppercase tracking-wider mb-3 text-stone-400">
                   Global Watch
                </div>
                <h3 className="text-2xl font-bold text-stone-200 uppercase mb-2">Global Intel</h3>
                <p className="text-xs text-stone-500 leading-relaxed mb-6">
                  Real-time decentralized threat mapping across 40,000+ nodes worldwide.
                </p>
                <div className="flex gap-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="h-8 w-1 bg-stone-800 group-hover:bg-stone-500 group-hover:animate-pulse transition-colors" style={{animationDelay: `${i*100}ms`}}></div>
                   ))}
                </div>
              </div>
              <div className="relative z-10 w-1/2 h-full flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
                 <Globe className="w-32 h-32 text-stone-800 group-hover:text-stone-700 group-hover:rotate-90 transition-all duration-1000" strokeWidth={0.5} />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-stone-100 rounded-full animate-ping absolute top-1/2 left-1/2"></div>
                 </div>
              </div>
            </div>

            {/* Card 3: Neural Scanning (Shield) */}
            <div className="group relative md:col-span-1 bg-[#110f0e] border border-stone-800 p-6 flex flex-col hover:border-stone-500 transition-colors duration-500 overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-500 to-transparent -translate-x-full group-hover:animate-[scan_1.5s_ease-in-out_infinite]"></div>
               <div className="mb-auto">
                 <h3 className="text-lg font-bold text-stone-200 uppercase mb-1">Deep Scan</h3>
                 <span className="text-[10px] text-stone-600">HEURISTIC ANALYSIS</span>
               </div>
               <div className="flex-grow flex items-center justify-center py-4">
                 <AnimatedShield />
               </div>
               <div className="mt-auto grid grid-cols-4 gap-1">
                  {Array.from({length: 8}).map((_, i) => (
                    <div key={i} className="h-1 bg-stone-800 group-hover:bg-stone-400 transition-colors duration-300" style={{ transitionDelay: `${i*50}ms` }}></div>
                  ))}
               </div>
            </div>

            {/* Card 4: Automated Patching (Code) */}
            <div className="group relative md:col-span-1 bg-stone-100 text-black p-6 flex flex-col justify-between overflow-hidden hover:bg-white transition-colors">
               <div className="absolute right-0 top-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
                 <Cpu className="w-24 h-24 rotate-12" />
               </div>
               <div>
                 <h3 className="text-lg font-bold uppercase mb-2">Auto-Patch</h3>
                 <p className="text-xs font-medium leading-tight max-w-[150px]">
                   Vulnerabilities patched in 0.4ms avg response time.
                 </p>
               </div>
               <div className="mt-4 bg-black/5 p-2 text-[10px] font-mono">
                  <div className="flex justify-between mb-1"><span>CVE-2024-92</span><span>FIXED</span></div>
                  <div className="w-full h-1 bg-black/10 overflow-hidden">
                     <div className="h-full bg-black w-0 group-hover:w-full transition-all duration-1000 ease-out"></div>
                  </div>
               </div>
            </div>

            {/* Card 5: Anomaly Detection (Graph) */}
            <div className="group relative md:col-span-1 bg-[#110f0e] border border-stone-800 p-6 flex flex-col hover:border-stone-500 transition-colors duration-500 overflow-hidden">
               <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-stone-200 uppercase">Anomaly</h3>
                  <Activity className="w-4 h-4 text-stone-600" />
               </div>
               <div className="flex-grow flex items-end gap-1 pb-2 border-b border-stone-800">
                  {[30, 50, 35, 70, 45, 60, 40, 80, 20, 90].map((h, i) => (
                    <div 
                      key={i} 
                      className="flex-1 bg-stone-800 group-hover:bg-stone-400 transition-all duration-300 hover:bg-stone-200 origin-bottom"
                      style={{ height: `${h}%` }}
                    ></div>
                  ))}
               </div>
               <p className="text-[10px] text-stone-500 mt-2 text-right font-mono">LIVE FEED :: ACTIVE</p>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-stone-800 bg-[#0f0d0c]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-stone-800">
          {[
            { label: "Threats Blocked", val: "9.4M+" },
            { label: "Uptime", val: "99.99%" },
            { label: "False Positives", val: "<0.01%" },
            { label: "Client Assets", val: "$42B" }
          ].map((stat, i) => (
            <div key={i} className="p-8 text-center group hover:bg-stone-900 transition-colors cursor-default">
              <h4 className="text-3xl font-bold text-stone-200 mb-1 group-hover:scale-110 transition-transform duration-300 block">{stat.val}</h4>
              <p className="text-[10px] uppercase tracking-widest text-stone-500 group-hover:text-stone-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-20 pb-8 px-4 border-t border-stone-800 bg-[#080706]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          
          <div className="max-w-xs">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-stone-100"></div>
                <span className="text-xl font-bold tracking-tighter text-stone-100">NEO<span className="text-stone-500">SEC</span></span>
             </div>
             <p className="text-xs text-stone-500 mb-6">
               AI-driven autonomous cybersecurity infrastructure for the modern web.
             </p>
             <div className="flex gap-4">
               <input 
                 type="email" 
                 placeholder="ENTER_EMAIL" 
                 className="bg-transparent border border-stone-800 px-3 py-2 text-xs w-48 focus:outline-none focus:border-stone-500 text-stone-300 placeholder-stone-700" 
               />
               <button className="bg-stone-800 text-stone-300 px-3 py-2 text-xs hover:bg-stone-700 transition-colors">
                 SUBMIT
               </button>
             </div>
          </div>

          <div className="flex flex-col md:flex-row gap-12 text-[10px] uppercase tracking-widest text-stone-500">
             <div className="flex flex-col gap-3">
               <span className="text-stone-100 mb-2">Platform</span>
               <a href="#" className="hover:text-stone-300">Features</a>
               <a href="#" className="hover:text-stone-300">Integrations</a>
               <a href="#" className="hover:text-stone-300">API</a>
             </div>
             <div className="flex flex-col gap-3">
               <span className="text-stone-100 mb-2">Company</span>
               <a href="#" className="hover:text-stone-300">Manifesto</a>
               <a href="#" className="hover:text-stone-300">Careers</a>
               <a href="#" className="hover:text-stone-300">Contact</a>
             </div>
             <div className="flex flex-col gap-3">
               <span className="text-stone-100 mb-2">Legal</span>
               <a href="#" className="hover:text-stone-300">Privacy</a>
               <a href="#" className="hover:text-stone-300">Terms</a>
             </div>
          </div>

        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center text-[10px] text-stone-700">
          <p>© 2025 NEOSEC INC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
             <span>SYSTEM: ONLINE</span>
             <span>LATENCY: 12ms</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
