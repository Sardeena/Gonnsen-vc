import { motion, AnimatePresence, useInView } from "motion/react";
import { ExternalLink, Copy, Users, ShoppingBag, Trophy, Megaphone, Calendar, Twitter, Instagram, Youtube, Clock, Zap, Play, X, ArrowUpDown, MessageSquare, Gift, Settings, ChevronRight, Moon, Sun, Plus, FileText, RefreshCw, Archive, Sliders, Trash2, History } from "lucide-react";
import React, { useState, useEffect, useMemo, useRef } from "react";

enum UserRole {
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
  MEMBER = 'MEMBER'
}

const CountUp = ({ end, duration = 2 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
};

const PollSection = ({ userRole }: { userRole: UserRole }) => {
  const [votes, setVotes] = useState({ map: 45, economy: 30, voice: 25 });
  const [hasVoted, setHasVoted] = useState(false);
  const total = votes.map + votes.economy + votes.voice;
  const isMod = userRole === UserRole.ADMIN || userRole === UserRole.MODERATOR;

  const handleVote = (type: keyof typeof votes) => {
    if (hasVoted) return;
    setVotes(prev => ({ ...prev, [type]: prev[type] + 1 }));
    setHasVoted(true);
  };

  const resetPoll = () => {
    setVotes({ map: 0, economy: 0, voice: 0 });
    setHasVoted(false);
  };

  return (
    <section className="py-24 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <MessageSquare className="text-gta-yellow" size={32} />
                <h3 className="font-display text-4xl uppercase gta-skew">COMMUNITY POLL</h3>
              </div>
              {isMod && (
                <button 
                  onClick={resetPoll}
                  className="bg-red-600 text-white px-3 py-1 text-[10px] font-bold uppercase gta-skew hover:bg-white hover:text-black transition-all"
                >
                  MOD: RESET POLL
                </button>
              )}
            </div>
            <p className="text-gray-400 text-lg mb-8 uppercase tracking-widest font-bold text-xs">
              What should be our next major focus for v3.0?
            </p>
            <div className="space-y-6">
              {[
                { id: 'map' as const, label: 'MAP EXPANSION (SF/LV)', count: votes.map },
                { id: 'economy' as const, label: 'ECONOMY OVERHAUL', count: votes.economy },
                { id: 'voice' as const, label: 'VOICE DEPTH & FX', count: votes.voice },
              ].map((option) => (
                <div key={option.id} className="relative">
                  <button 
                    disabled={hasVoted}
                    onClick={() => handleVote(option.id)}
                    className="w-full text-left p-4 bg-white/5 gta-border relative z-10 hover:bg-white/10 transition-colors disabled:cursor-default"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-display text-xl uppercase">{option.label}</span>
                      <span className="font-mono text-gta-yellow">{total > 0 ? Math.round((option.count / total) * 100) : 0}%</span>
                    </div>
                    <div className="h-2 bg-white/10 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${total > 0 ? (option.count / total) * 100 : 0}%` }}
                        className="h-full bg-gta-yellow"
                      />
                    </div>
                  </button>
                </div>
              ))}
            </div>
            {hasVoted && (
              <p className="mt-6 text-gta-yellow font-bold uppercase tracking-widest text-xs animate-pulse">
                Thanks for your contribution, Citizen!
              </p>
            )}
          </div>
          <div className="hidden lg:block relative aspect-square bg-gta-dark gta-border p-8">
             <div className="absolute inset-0 bg-gta-yellow/5 animate-pulse pointer-events-none"></div>
             <div className="h-full border-2 border-white/10 p-4 relative overflow-hidden">
                <div className="font-display text-8xl opacity-10 leading-none select-none">
                  VOTE<br/>COUNT<br/>LIVE
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <Trophy size={120} className="text-gta-yellow opacity-20" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeedbackForm = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section className="py-24 bg-gta-dark">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h3 className="font-display text-4xl uppercase mb-4 gta-skew">CITIZEN FEEDBACK</h3>
        <p className="text-gray-400 uppercase tracking-widest text-xs mb-12">Submit suggestions or report issues directly to central authority</p>
        
        {status === 'success' ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gta-yellow text-black p-8 gta-border"
          >
            <Trophy size={48} className="mx-auto mb-4" />
            <h4 className="font-display text-3xl uppercase mb-2">REPORT RECEIVED</h4>
            <p className="font-bold uppercase tracking-widest text-sm">Your feedback has been logged in our systems. Dismissed.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input 
                required
                type="text" 
                placeholder="CHARACTER NAME"
                className="w-full bg-black border-2 border-white/10 p-4 font-mono text-white focus:border-gta-yellow outline-none transition-colors"
              />
              <select className="w-full bg-black border-2 border-white/10 p-4 font-mono text-white focus:border-gta-yellow outline-none transition-colors">
                <option>REPORT ISSUE</option>
                <option>SUGGESTION</option>
                <option>ADMIN COMPLAINT</option>
                <option>UNBAN REQUEST</option>
              </select>
            </div>
            <textarea 
              required
              rows={4}
              placeholder="DETAILED INTEL..."
              className="w-full bg-black border-2 border-white/10 p-4 font-mono text-white focus:border-gta-yellow outline-none transition-colors resize-none"
            ></textarea>
            <button 
              disabled={status === 'submitting'}
              className="gta-button w-full disabled:opacity-50"
            >
              {status === 'submitting' ? 'TRANSMITTING...' : 'SUBMIT INTEL'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
const CountdownTimer = ({ theme }: { theme: string }) => {
  const targetDate = new Date("2026-05-20T20:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gta-accent text-black overflow-hidden relative">
      {/* Decorative stars like wanted Level */}
      <div className="absolute top-4 right-4 flex gap-2 opacity-30">
        {[...Array(6)].map((_, i) => (
          <Trophy key={i} size={24} fill="black" />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/3">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="animate-bounce" fill="black" />
              <span className="font-display text-2xl uppercase tracking-tighter">UPCOMING MISSION</span>
            </div>
            <h3 className="font-display text-6xl uppercase gta-skew leading-none mb-4">
              THE GREAT <br/>BANK HEIST
            </h3>
            <p className="font-bold text-sm uppercase tracking-widest opacity-80">
              Coordinated faction warfare. $5,000,000 In-game bounty.
            </p>
          </div>

          <div className="flex gap-4 md:gap-8 flex-wrap justify-center">
            {[
              { label: "DAYS", value: timeLeft.days },
              { label: "HOURS", value: timeLeft.hours },
              { label: "MINS", value: timeLeft.minutes },
              { label: "SECS", value: timeLeft.seconds },
            ].map((unit, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="bg-black text-white w-20 h-24 md:w-28 md:h-32 flex items-center justify-center gta-border-white gta-skew mb-3">
                  <span className="font-display text-5xl md:text-7xl">{unit.value.toString().padStart(2, '0')}</span>
                </div>
                <span className="font-display text-lg uppercase tracking-widest">{unit.label}</span>
              </div>
            ))}
          </div>

          <div className="md:w-1/4">
             <button className="w-full bg-black text-white px-8 py-4 font-display text-2xl uppercase gta-skew hover:bg-white hover:text-black transition-all border-4 border-black">
                PRE-REGISTER
             </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Navbar = ({ onPageChange, currentPage, theme, toggleTheme, userRole, setUserRole }: { onPageChange: (p: string) => void, currentPage: string, theme: string, toggleTheme: () => void, userRole: UserRole, setUserRole: (r: UserRole) => void }) => {
  const canSeeDashboard = userRole === UserRole.ADMIN || userRole === UserRole.MODERATOR;

  return (
    <nav className={`fixed top-0 w-full z-100 transition-colors ${theme === 'dark' ? 'bg-black/80' : 'bg-white/80'} backdrop-blur-md border-b-2 border-gta-yellow`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div 
            className="font-display text-2xl text-gta-yellow gta-skew tracking-tighter cursor-pointer"
            onClick={() => onPageChange('home')}
          >
            GONNSEN TERRITORY
          </div>
          
          {/* Role Switcher */}
          <div className="hidden lg:flex bg-black/40 border border-white/10 p-1 gta-skew">
            {(Object.values(UserRole) as UserRole[]).map(r => (
              <button 
                key={r}
                onClick={() => setUserRole(r)}
                className={`px-3 py-0.5 text-[10px] font-bold uppercase transition-all ${userRole === r ? 'bg-gta-yellow text-black' : 'text-gray-500 hover:text-white'}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="hidden md:flex gap-8 font-display text-sm uppercase tracking-widest items-center">
          <button onClick={() => onPageChange('home')} className={`hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'} ${currentPage === 'home' ? 'text-gta-yellow!' : ''}`}>Home</button>
          <a href="#stats" className={`hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'}`}>Stats</a>
          <button onClick={() => onPageChange('giveaway')} className={`hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'} ${currentPage === 'giveaway' ? 'text-gta-yellow!' : ''}`}>Giveaways</button>
          {canSeeDashboard && (
            <button onClick={() => onPageChange('dashboard')} className={`hover:text-gta-yellow transition-colors font-bold flex items-center gap-2 ${theme === 'light' ? 'text-black' : 'text-white'} ${currentPage === 'dashboard' ? 'text-gta-yellow!' : ''}`}>
              <Settings size={14} /> DASHBOARD
            </button>
          )}
          <a href="#hall-of-fame" className={`hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'}`}>Legends</a>
          
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className={`p-2 hover:bg-gta-yellow hover:text-black rounded-full transition-all ${theme === 'light' ? 'text-black' : 'text-white'}`}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-[10px] font-bold uppercase text-gray-500 tracking-tighter">
            Rank: <span className="text-gta-yellow">{userRole}</span>
          </div>
          <a href="https://discord.gg/gonnsenterritory" className="gta-button py-1 px-4 text-sm">Join Discord</a>
        </div>
      </div>
    </nav>
  );
};

const AdminDashboard = () => {
  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 pb-24">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <Settings className="text-gta-yellow" size={40} />
            <h2 className="font-display text-5xl uppercase gta-skew tracking-tighter">CENTRAL COMMAND</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-500 text-[10px] font-bold uppercase border border-green-500/30">
               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
               Systems Operational
            </div>
            <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
               Last Update: {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
           {[
             { label: 'Player Count', value: '142', sub: '+12% from peak', icon: Users, color: 'text-gta-yellow' },
             { label: 'Server Load', value: '34%', sub: 'Healthy', icon: Zap, color: 'text-blue-400' },
             { label: 'Active Factions', value: '12', sub: '3 Conflicts Active', icon: Trophy, color: 'text-red-400' },
             { label: 'Reports', value: '4', sub: 'Pending Action', icon: MessageSquare, color: 'text-purple-400' },
           ].map((stat, i) => (
             <div key={i} className="bg-black gta-border p-6 group hover:bg-white/5 transition-all">
                <div className="flex justify-between items-start mb-4">
                   <div className={`${stat.color} bg-black p-2 border border-white/10 group-hover:bg-white group-hover:text-black transition-colors`}>
                      <stat.icon size={24} />
                   </div>
                   <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
                </div>
                <div className="font-display text-4xl mb-1">{stat.value}</div>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">{stat.sub}</div>
             </div>
           ))}
        </div>

        {/* Tactical Overview */}
        <div className="grid lg:grid-cols-3 gap-8">
           {/* Active Citizens */}
           <div className="lg:col-span-2 bg-black gta-border p-8">
              <h3 className="font-display text-2xl uppercase mb-8 flex items-center gap-3">
                 <Users className="text-gta-yellow" /> CITIZEN OVERWATCH
              </h3>
              <div className="overflow-x-auto">
                 <table className="w-full text-left font-mono text-xs">
                    <thead>
                       <tr className="border-b-2 border-white/10 bg-white/5">
                          <th className="p-4 uppercase text-gray-500 tracking-widest">ID</th>
                          <th className="p-4 uppercase text-gray-500 tracking-widest">CHARACTER</th>
                          <th className="p-4 uppercase text-gray-500 tracking-widest">STANDING</th>
                          <th className="p-4 uppercase text-gray-500 tracking-widest">FACTION</th>
                          <th className="p-4 uppercase text-gray-500 tracking-widest">VOICE</th>
                          <th className="p-4 uppercase text-gray-500 tracking-widest">ACTION</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                       {[
                         { id: '#4201', name: 'CJ_Johnson', standing: 'Honored', faction: 'Grove Street', voice: 'Connected' },
                         { id: '#4202', name: 'Big_Smoke', standing: 'Suspect', faction: 'Independent', voice: 'Disconnected' },
                         { id: '#4203', name: 'Kendl_S', standing: 'Neutral', faction: 'Families', voice: 'Connected' },
                         { id: '#4204', name: 'Officer_Tenp', standing: 'Hated', faction: 'C.R.A.S.H', voice: 'Connected' },
                         { id: '#4205', name: 'Ryder_Ninja', standing: 'Wanted', faction: 'Ballas', voice: 'Connected' },
                       ].map((user, i) => (
                         <tr key={i} className="hover:bg-white/5 transition-colors">
                            <td className="p-4 font-bold text-gray-600">{user.id}</td>
                            <td className="p-4 font-bold uppercase">{user.name}</td>
                            <td className="p-4">
                               <span className={`px-2 py-0.5 rounded-sm ${
                                 user.standing === 'Honored' ? 'bg-green-500/20 text-green-400' :
                                 user.standing === 'Wanted' ? 'bg-red-500/20 text-red-500 animate-pulse' :
                                 user.standing === 'Suspect' ? 'bg-yellow-500/20 text-yellow-500' : 
                                 'bg-gray-500/20 text-gray-500'
                               }`}>
                                 {user.standing}
                               </span>
                            </td>
                            <td className="p-4 uppercase tracking-tighter text-gray-400">{user.faction}</td>
                            <td className="p-4">
                               <div className="flex items-center gap-2">
                                  <div className={`w-1.5 h-1.5 rounded-full ${user.voice === 'Connected' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                  {user.voice}
                               </div>
                            </td>
                            <td className="p-4">
                               <button className="text-gta-yellow hover:underline uppercase font-bold text-[10px]">INTEL</button>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>

           {/* Moderation Tools */}
           <div className="bg-black gta-border p-8">
              <h3 className="font-display text-2xl uppercase mb-8 flex items-center gap-3">
                 <Sliders className="text-gta-yellow" /> COMMAND TOOLS
              </h3>
              <div className="space-y-6">
                 {[
                   { label: 'Voice Enforcements', desc: 'Strict mic quality filtering', active: true },
                   { label: 'Global XP Boost', desc: 'Active for next 2 hours', active: true },
                   { label: 'Maintenance Mode', desc: 'Lock server entry', active: false },
                   { label: 'Roleplay Depth', desc: 'Mandatory me/do actions', active: false },
                 ].map((tool, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-white/5 group border-l-4 border-transparent hover:border-gta-yellow transition-all">
                      <div>
                         <div className="font-display text-sm uppercase group-hover:text-gta-yellow transition-colors">{tool.label}</div>
                         <div className="text-[10px] text-gray-500 font-bold uppercase">{tool.desc}</div>
                      </div>
                      <div className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${tool.active ? 'bg-gta-yellow' : 'bg-gray-700'}`}>
                         <div className={`absolute top-1 w-4 h-4 bg-black transition-all ${tool.active ? 'right-1' : 'left-1'}`}></div>
                      </div>
                   </div>
                 ))}
              </div>
              
              <div className="mt-12 space-y-4">
                 <button className="w-full gta-button py-3 text-center">
                    ANNOUNCE TO SERVER
                 </button>
                 <button className="w-full bg-red-600 text-white font-display uppercase p-3 skew-x-[-10deg] hover:bg-white hover:text-red-600 transition-all border-none">
                    EMERGENCY REBOOT
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const GiveawayPage = ({ userRole }: { userRole: UserRole }) => {
  const [giveaways, setGiveaways] = useState([
    { id: 1, title: "PREMIUM SEASON PASS", endAt: new Date(Date.now() + 86400000 * 2), entries: 450, status: 'active', prize: "$50 Store Credit" },
    { id: 2, title: "CUSTOM HOUSE INTERIOR", endAt: new Date(Date.now() + 3600000 * 5), entries: 120, status: 'active', prize: "Luxury Mansion" },
  ]);

  const canManage = userRole === UserRole.ADMIN || userRole === UserRole.MODERATOR;
  const isAdmin = userRole === UserRole.ADMIN;
  const [showApply, setShowApply] = useState(false);
  const [showMyApps, setShowMyApps] = useState(false);
  const [showLimitsModal, setShowLimitsModal] = useState(false);
  const [entryLimit, setEntryLimit] = useState(1);

  const [myApps] = useState([
    { id: 101, title: "VEHICLE MOD PACK", status: 'pending', date: '2026-05-05' },
    { id: 102, title: "FACTION WEAPONS DROP", status: 'rejected', date: '2026-04-20' },
  ]);

  const clearGiveaways = () => {
    if (window.confirm("ARE YOU SURE YOU WANT TO TERMINATE ALL ACTIVE DROPS? THIS ACTION IS IRREVERSIBLE.")) {
      setGiveaways([]);
    }
  };

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <Gift className="text-gta-yellow" size={40} />
              <h2 className="font-display text-5xl uppercase gta-skew tracking-tighter">LOOT DROPS</h2>
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">High Stakes Giveaways for Loyal Citizens</p>
          </div>
          
          <div className="flex flex-wrap gap-4">
             {canManage && (
               <div className="flex items-center gap-2 px-4 py-2 bg-gta-yellow text-black text-xs font-bold uppercase gta-skew">
                 <Settings size={14} /> {userRole} MODE ACTIVE
               </div>
             )}
             <button 
               onClick={() => setShowMyApps(!showMyApps)}
               className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-xs font-bold uppercase hover:bg-white hover:text-black transition-all"
             >
               <History size={14} /> MY APPLICATIONS
             </button>
             <button 
               onClick={() => setShowApply(true)}
               className="gta-button py-2 text-sm"
             >
               HOST A GIVEAWAY
             </button>
          </div>
        </div>

        {/* My Applications Section */}
        <AnimatePresence>
          {showMyApps && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-12 overflow-hidden"
            >
              <div className="bg-white/5 p-8 gta-border-white/10">
                <h3 className="font-display text-2xl uppercase mb-6 flex items-center gap-2">
                  <History className="text-gta-yellow" /> YOUR REQUISITIONS
                </h3>
                <div className="space-y-4">
                  {myApps.map(app => (
                    <div key={app.id} className="flex items-center justify-between p-4 bg-black/40 border border-white/5 hover:border-white/20 transition-all">
                      <div>
                        <div className="font-display text-lg uppercase">{app.title}</div>
                        <div className="text-[10px] text-gray-500 font-bold uppercase">SUBMITTED: {app.date}</div>
                      </div>
                      <div className={`px-3 py-1 text-[10px] font-bold uppercase gta-skew ${
                        app.status === 'pending' ? 'bg-gta-yellow text-black' : 
                        app.status === 'approved' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                      }`}>
                        {app.status}
                      </div>
                    </div>
                  ))}
                  {myApps.length === 0 && <p className="text-gray-500 text-xs uppercase font-bold text-center py-8">NO APPLICATIONS FOUND</p>}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isAdmin && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="mb-12 bg-gta-yellow p-8 gta-border text-black"
          >
             <h3 className="font-display text-2xl uppercase mb-4">ADMIN TERMINAL</h3>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button className="flex items-center justify-center gap-3 bg-black text-white p-4 font-display text-lg uppercase skew-x-[-10deg] hover:bg-white hover:text-black transition-all">
                  <Plus size={20} /> CREATE NEW DROP
                </button>
                <button className="flex items-center justify-center gap-3 bg-black text-white p-4 font-display text-lg uppercase skew-x-[-10deg] hover:bg-white hover:text-black transition-all">
                  <FileText size={20} /> LOG RECENT WINNERS
                </button>
                <button className="flex items-center justify-center gap-3 bg-black text-white p-4 font-display text-lg uppercase skew-x-[-10deg] hover:bg-white hover:text-black transition-all">
                  <RefreshCw size={20} /> RESET TIMERS
                </button>
                <button className="flex items-center justify-center gap-3 bg-black text-white p-4 font-display text-lg uppercase skew-x-[-10deg] hover:bg-white hover:text-black transition-all">
                  <Archive size={20} /> ARCHIVE OLD GIVEAWAYS
                </button>
                <button 
                  onClick={() => setShowLimitsModal(true)}
                  className="flex items-center justify-center gap-3 bg-black text-white p-4 font-display text-lg uppercase skew-x-[-10deg] hover:bg-white hover:text-black transition-all"
                >
                  <Sliders size={20} /> MANAGE ENTRY LIMITS
                </button>
                <button 
                  onClick={clearGiveaways}
                  className="flex items-center justify-center gap-3 bg-red-600 text-white p-4 font-display text-lg uppercase skew-x-[-10deg] hover:bg-white hover:text-red-600 transition-all border-none"
                >
                  <Trash2 size={20} /> CLEAR ACTIVE GIVEAWAYS
                </button>
             </div>
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
           {giveaways.map(g => (
             <div key={g.id} className="bg-black gta-border overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4">
                   <div className="bg-gta-accent text-white px-3 py-1 font-bold text-xs uppercase animate-pulse">
                      {g.status}
                   </div>
                </div>
                <div className="p-8">
                   <div className="text-gta-yellow font-mono text-sm mb-2">ENDS IN: 48:12:05</div>
                   <h3 className="font-display text-4xl uppercase mb-2 gta-skew">{g.title}</h3>
                   <div className="flex items-center gap-2 text-gray-500 font-bold uppercase text-xs mb-6">
                      <Users size={14} /> {g.entries} ACTIVE ENTRIES
                   </div>
                   
                   <div className="bg-white/5 p-6 mb-8 border-l-4 border-gta-yellow">
                      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">PRIZE POOL</div>
                      <div className="font-display text-2xl text-white uppercase">{g.prize}</div>
                   </div>

                   <div className="flex gap-4">
                      <button className="gta-button flex-1 py-4">ENTER GIVEAWAY</button>
                      {isAdmin && (
                        <button className="aspect-square bg-red-600 flex items-center justify-center gta-border px-4 transition-transform hover:scale-105">
                          <X size={24} color="white" />
                        </button>
                      )}
                   </div>
                </div>
             </div>
           ))}
        </div>

        {showApply && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
             <div className="bg-gta-dark max-w-xl w-full p-12 gta-border-white relative">
                <button onClick={() => setShowApply(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                  <X size={32} />
                </button>
                <div className="text-center">
                   <Gift size={64} className="mx-auto text-gta-yellow mb-6" />
                   <h2 className="font-display text-4xl uppercase mb-4">HOST APPLICATION</h2>
                   <p className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-12">Want to give back to the community? Fill out the requisition.</p>
                   
                   <div className="space-y-4 text-left">
                      <div className="space-y-1">
                        <label className="text-[10px] text-gta-yellow font-bold uppercase">Prize Details</label>
                        <input className="w-full bg-black border-2 border-white/10 p-3 outline-none focus:border-gta-yellow" placeholder="What are you giving away?" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-gta-yellow font-bold uppercase">Why host?</label>
                        <textarea className="w-full bg-black border-2 border-white/10 p-3 outline-none focus:border-gta-yellow h-24" placeholder="Briefly explain your intent"></textarea>
                      </div>
                      <button className="gta-button w-full mt-8">SUBMIT REQUISITION</button>
                   </div>
                </div>
             </div>
          </div>
        )}

        {showLimitsModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
             <div className="bg-black max-w-md w-full p-10 gta-border-white relative">
                <button onClick={() => setShowLimitsModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                  <X size={24} />
                </button>
                <div className="text-center">
                   <Sliders size={48} className="mx-auto text-gta-yellow mb-6" />
                   <h2 className="font-display text-3xl uppercase mb-2">ENTRY RIGGING</h2>
                   <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-8">Set mandatory entry caps per citizen</p>
                   
                   <div className="space-y-6 text-left">
                      <div className="space-y-2">
                        <div className="flex justify-between items-end">
                          <label className="text-xs text-gta-yellow font-bold uppercase">MAX ENTRIES PER USER</label>
                          <span className="font-display text-2xl text-white">{entryLimit}</span>
                        </div>
                        <input 
                          type="range" 
                          min="1" 
                          max="10" 
                          value={entryLimit}
                          onChange={(e) => setEntryLimit(parseInt(e.target.value))}
                          className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-gta-yellow" 
                        />
                      </div>
                      <button 
                        onClick={() => setShowLimitsModal(false)}
                        className="gta-button w-full mt-4"
                      >
                        APPLY CONSTRAINTS
                      </button>
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Hero = () => (
  <section className="relative min-h-[80vh] flex items-center justify-center pt-20 overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
       <img 
        src="https://images.unsplash.com/photo-1542296118-2f16ef06e12e?q=80&w=2670&auto=format&fit=crop" 
        alt="Urban background" 
        className="w-full h-full object-cover grayscale"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gta-dark/50 to-gta-dark"></div>
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-display text-white text-xl md:text-2xl uppercase tracking-[0.2em] mb-4 gta-text-shadow">
          Welcome to the Streets
        </h2>
        <h1 className="font-display text-gta-yellow text-6xl md:text-9xl uppercase leading-none gta-text-shadow gta-skew mb-8">
          GONNSEN<br/>TERRITORY
        </h1>
        <p className="max-w-2xl mx-auto text-gray-300 text-lg mb-12">
          The ultimate voice-centric SAMP experience. Built by the community, for the community. Enter the most active voice-chat territory in San Andreas.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <button className="gta-button">Enter Server</button>
          <button className="px-8 py-3 border-2 border-white font-display text-xl uppercase skew-x-[-5deg] hover:bg-white hover:text-black transition-all">
            See Hall of Fame
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const IPSection = () => {
  const [copied, setCopied] = useState(false);
  const serverIP = "play.gonnsenterritory.com:7777";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(serverIP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="stats" className="py-20 bg-gta-yellow text-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-12">
          <div className="flex-1 min-w-[300px]">
             <h3 className="font-display text-4xl uppercase mb-4 skew-x-[-5deg]">SERVER STATUS</h3>
             <div className="flex items-center gap-4 mb-6">
                <span className="w-4 h-4 rounded-full bg-green-600 animate-pulse"></span>
                <span className="font-mono font-bold text-xl uppercase tracking-tighter">Online & Active</span>
             </div>
             <p className="text-xl font-medium mb-8">
                Join 150+ players currently dominating the territory. High performance, zero lag, full voice support.
             </p>
             <div className="relative group">
                <div onClick={copyToClipboard} className="bg-black text-white p-4 font-mono text-lg flex items-center justify-between cursor-pointer border-4 border-black hover:bg-white hover:text-black transition-all">
                  <span>{serverIP}</span>
                  <Copy size={20} className={copied ? "text-green-500" : "text-gray-400"} />
                </div>
                {copied && <span className="absolute -top-8 left-0 text-sm font-bold uppercase">Copied to clipboard!</span>}
             </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
             <div className="bg-black text-white p-6 gta-border">
                <div className="font-display text-4xl mb-2 text-gta-yellow"><CountUp end={1200} />+</div>
                <div className="text-xs uppercase font-bold text-gray-400 tracking-widest">Active Members</div>
             </div>
             <div className="bg-black text-white p-6 gta-border">
                <div className="font-display text-4xl mb-2 text-gta-yellow"><CountUp end={100} />%</div>
                <div className="text-xs uppercase font-bold text-gray-400 tracking-widest">Server Uptime</div>
             </div>
             <div className="bg-black text-white p-6 gta-border">
                <div className="font-display text-4xl mb-2 text-gta-yellow">VOICE</div>
                <div className="text-xs uppercase font-bold text-gray-400 tracking-widest">Integrated Plugin</div>
             </div>
             <div className="bg-black text-white p-6 gta-border">
                <div className="font-display text-4xl mb-2 text-gta-yellow"><CountUp end={54} />+</div>
                <div className="text-xs uppercase font-bold text-gray-400 tracking-widest">Custom Scripts</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Leaderboards = () => (
  <section className="py-24 bg-gta-dark">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16">
        {/* Top Members */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <Users className="text-gta-yellow" size={32} />
            <h3 className="font-display text-4xl uppercase skew-x-[-10deg]">TOP TERRITORY MEMBERS</h3>
          </div>
          <div className="space-y-4">
            {[
              { name: "BigSmokesGhost", rank: "Kingpin", points: "24.5k" },
              { name: "Don_Gonnsen", rank: "Founder", points: "19.2k" },
              { name: "Vanny_Vice", rank: "Legend", points: "15.8k" },
              { name: "Crips_Chief", rank: "General", points: "12.4k" },
              { name: "SAMP_GURU", rank: "Elite", points: "10.1k" },
            ].map((member, i) => (
              <div key={i} className="group relative bg-white/5 p-4 flex items-center justify-between border-l-4 border-transparent hover:border-gta-yellow hover:bg-white/10 transition-all">
                <div className="flex items-center gap-4">
                  <span className="font-display text-2xl text-gray-500 group-hover:text-gta-yellow">0{i+1}</span>
                  <div>
                    <div className="font-bold text-lg uppercase">{member.name}</div>
                    <div className="text-xs text-gta-yellow font-bold uppercase">{member.rank}</div>
                  </div>
                </div>
                <div className="font-mono text-gta-yellow font-bold">{member.points} XP</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Sellers */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <ShoppingBag className="text-gta-yellow" size={32} />
            <h3 className="font-display text-4xl uppercase skew-x-[-10deg]">SUPPLY KINGPINS</h3>
          </div>
          <div className="space-y-4">
            {[
              { name: "BlackMarket_Bob", item: "Custom Lowriders", sales: "$1.2M" },
              { name: "ArmoryChief", item: "Elite Gear", sales: "$940K" },
              { name: "PropDealer", item: "Real Estate", sales: "$820K" },
              { name: "TheSkinFixer", item: "Premium Skins", sales: "$450K" },
              { name: "GonnsenStore", item: "Supplies", sales: "$320K" },
            ].map((seller, i) => (
              <div key={i} className="group bg-white/5 p-4 flex items-center justify-between hover:bg-white/10 transition-all border-r-4 border-transparent hover:border-gta-accent">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gta-yellow/20 flex items-center justify-center text-gta-yellow font-display text-xl">
                    $
                  </div>
                  <div>
                    <div className="font-bold text-lg uppercase">{seller.name}</div>
                    <div className="text-xs text-gray-400 uppercase">{seller.item}</div>
                  </div>
                </div>
                <div className="font-mono text-green-500 font-bold">{seller.sales}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const HallOfFame = () => (
  <section id="hall-of-fame" className="py-24 bg-black overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <Trophy className="mx-auto text-gta-yellow mb-4" size={48} />
        <h3 className="font-display text-6xl md:text-7xl uppercase skew-x-[-5deg] tracking-tight">HALL OF FAME</h3>
        <p className="text-gray-400 uppercase tracking-[0.3em] text-sm mt-2">The Legends of the Territory</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: "OG_GONNSEN", role: "THE CREATOR", desc: "Started it all in 2022. The vision behind the voice.", id: "legend-1" },
          { name: "SWEET_JOHNSON", role: "THE ELDER", desc: "First to master the voice plugin. Top strategist.", id: "legend-2" },
          { name: "CASH_FLOW", role: "THE TYCOON", desc: "Built the largest discord economy in SAMP history.", id: "legend-3" },
        ].map((legend, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.02 }}
            className="group relative bg-gta-dark p-8 border-t-4 border-gta-yellow gta-border hover:bg-gta-yellow hover:text-black transition-all duration-300"
          >
            <div className="absolute -top-4 -right-4 bg-black text-gta-yellow w-12 h-12 flex items-center justify-center font-display text-2xl gta-border">
              {i+1}
            </div>
            <h4 className="font-display text-3xl uppercase mb-2 skew-x-[-10deg]">{legend.name}</h4>
            <div className="text-gta-yellow font-bold text-sm uppercase mb-4 tracking-widest group-hover:text-black">
              {legend.role}
            </div>
            <p className="text-gray-400 group-hover:text-black/80">
              {legend.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const EventModal = ({ event, onClose }: { event: any, onClose: () => void }) => {
  if (!event) return null;
  
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative bg-gta-dark w-full max-w-5xl max-h-[90vh] overflow-y-auto gta-border-white"
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-gta-yellow text-black p-2 gta-border hover:bg-white transition-colors">
          <X size={24} />
        </button>

        <div className="grid lg:grid-cols-2 gap-0">
          <div className="bg-black aspect-video lg:aspect-square">
            <img src={event.img} className="w-full h-full object-cover" alt={event.title} referrerPolicy="no-referrer" />
          </div>
          <div className="p-8 lg:p-12">
            <div className="text-gta-yellow font-display text-sm mb-2 tracking-widest uppercase">{event.tag} • {event.date}</div>
            <h2 className="font-display text-5xl uppercase gta-skew tracking-tighter mb-6">{event.title}</h2>
            <div className="text-gray-300 leading-relaxed mb-8 text-lg">{event.desc}</div>
            
            <div className="mb-8">
              <h4 className="font-display text-xl uppercase mb-4 text-gta-yellow">GALLERY</h4>
              <div className="grid grid-cols-3 gap-2">
                {[event.img, ...event.gallery].map((img: string, idx: number) => (
                  <div key={idx} className="aspect-square bg-white/5 overflow-hidden gta-border border-white/10 group cursor-pointer">
                    <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" alt="Gallery" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <a href={event.videoUrl} target="_blank" rel="noopener noreferrer" className="gta-button text-center w-full flex items-center justify-center gap-2">
                <Play size={20} fill="black" /> WATCH REPLAY
              </a>
              <a href="https://discord.gg/gonnsenterritory" target="_blank" rel="noopener noreferrer" className="w-full px-8 py-3 border-2 border-white font-display text-xl uppercase skew-x-[-5deg] hover:bg-white hover:text-black transition-all text-center">
                JOIN DISCORD FOR MORE
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const EventRecaps = () => {
  const [filter, setFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState<"NEWEST" | "OLDEST">("NEWEST");
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  const initialEvents = [
    { 
      id: 1,
      title: "The Great Territory Race 2026", 
      date: "2026-05-01", 
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2576&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=2670&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2670&auto=format&fit=crop"
      ],
      tag: "RACING",
      desc: "A high-stakes pursuit across Los Santos. Over 50 racers competed for the ultimate title of Street King.",
      winners: ["Speedy_Gonzales", "Nitro_Nick", "Wheelman_Will"],
      url: "https://discord.gg/gonnsen-events",
      videoUrl: "#"
    },
    { 
      id: 2,
      title: "Voice Battle: King of the Hill", 
      date: "2026-04-24", 
      img: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2670&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=2670&auto=format&fit=crop"
      ],
      tag: "COMBAT",
      desc: "The fiercest voice-coordinated firefight at the Vinewood sign. Factions clashed for 3 hours of intense combat.",
      winners: ["Crips_General", "Grove_OG", "Mafia_Don"],
      url: "https://discord.gg/gonnsen-events",
      videoUrl: "#"
    },
    { 
      id: 3,
      title: "Community Lowrider Show", 
      date: "2026-05-05", 
      img: "https://images.unsplash.com/photo-1558981403-c5f91ebce6ad?q=80&w=2670&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1571439282710-16597793d4f4?q=80&w=2670&auto=format&fit=crop"
      ],
      tag: "COMMUNITY",
      desc: "The chrome was shining at the Santa Maria Beach. Players showed off their custom hydrualics and paint jobs.",
      winners: ["Chrome_King", "Bounce_Master", "Low_Slow"],
      url: "https://discord.gg/gonnsen-events",
      videoUrl: "#"
    }
  ];

  const filteredAndSortedEvents = useMemo(() => {
    let result = filter === "ALL" 
      ? initialEvents 
      : initialEvents.filter(e => e.tag === filter);
    
    return [...result].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === "NEWEST" ? dateB - dateA : dateA - dateB;
    });
  }, [filter, sortOrder]);

  return (
    <section id="events" className="py-24 bg-gta-dark">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <Calendar className="text-gta-yellow" size={32} />
              <h3 className="font-display text-4xl uppercase skew-x-[-10deg]">EVENT RECAPS</h3>
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Relive the Most Intense Moments</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex bg-black p-1 gta-border">
              {["ALL", "RACING", "COMBAT", "COMMUNITY"].map(t => (
                <button 
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-4 py-1 text-xs font-bold uppercase transition-all ${filter === t ? 'bg-gta-yellow text-black' : 'text-gray-500 hover:text-white'}`}
                >
                  {t}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setSortOrder(prev => prev === "NEWEST" ? "OLDEST" : "NEWEST")}
              className="flex items-center gap-2 bg-black px-4 py-2 gta-border text-xs font-bold uppercase text-gta-yellow hover:bg-white hover:text-black transition-all"
            >
              <ArrowUpDown size={14} /> {sortOrder}
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAndSortedEvents.map((event) => (
            <motion.div 
              layout
              key={event.id} 
              className="group flex flex-col bg-black gta-border overflow-hidden"
            >
              <div 
                className="relative aspect-video overflow-hidden cursor-pointer"
                onClick={() => setSelectedEvent(event)}
              >
                <img 
                  src={event.img} 
                  alt={event.title} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-gta-yellow text-black px-3 py-1 font-bold text-xs uppercase gta-skew">
                  {event.tag}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="bg-gta-yellow text-black p-4 rounded-full gta-border translate-y-4 group-hover:translate-y-0 transition-transform">
                      <Play size={32} fill="black" />
                   </div>
                </div>
                <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black via-black/40 to-transparent">
                  <div className="text-gta-yellow font-mono text-xs mb-1">{event.date}</div>
                  <h4 className="font-display text-2xl uppercase skew-x-[-5deg] group-hover:text-gta-yellow transition-colors leading-tight">
                    {event.title}
                  </h4>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-gray-400 text-xs mb-6 line-clamp-2">
                  {event.desc}
                </div>
                
                <div className="mb-6">
                  <div className="text-[10px] font-bold uppercase text-gray-500 tracking-widest mb-2">WINNERS</div>
                  <div className="flex flex-wrap gap-1">
                    {event.winners.map((winner, idx) => (
                      <span key={idx} className="bg-white/5 px-2 py-0.5 text-[10px] border border-white/10 font-bold uppercase text-white/70">
                        {winner}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex gap-2">
                  <button 
                    onClick={() => setSelectedEvent(event)}
                    className="flex-1 inline-flex items-center justify-center gap-2 text-white font-display text-sm uppercase skew-x-[-10deg] hover:text-black hover:bg-gta-yellow transition-all bg-white/5 py-2 px-4 border-l-4 border-gta-yellow"
                  >
                    RECAP <ExternalLink size={14} />
                  </button>
                  <a 
                    href={event.videoUrl}
                    className="aspect-square bg-white/10 flex items-center justify-center hover:bg-white transition-colors hover:text-black gta-border border-white/20"
                    title="Watch Replay"
                  >
                    <Play size={16} fill="currentColor" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
           <div className="inline-block relative">
              <div className="absolute -inset-4 border-2 border-dashed border-white/20 animate-[spin_10s_linear_infinite]"></div>
              <a href="https://discord.gg/gonnsenterritory" target="_blank" rel="noopener noreferrer" className="gta-button">
                 JOIN FOR NEXT EVENT
              </a>
           </div>
        </div>
      </div>

      <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </section>
  );
};

const VideoGallery = () => (
  <section id="cinematics" className="py-24 bg-black relative overflow-hidden">
    {/* Decorative halftone pattern */}
    <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>

    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="flex items-center gap-4 mb-16">
        <Play className="text-gta-yellow" size={40} fill="currentColor" />
        <div>
          <h3 className="font-display text-5xl uppercase skew-x-[-10deg] leading-none mb-2">TERRITORY CINEMATICS</h3>
          <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-xs">Official Trailers & Community Highlights</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Featured Video */}
        <div className="lg:col-span-2 group relative bg-gta-dark gta-border overflow-hidden aspect-video">
          <img 
            src="https://images.unsplash.com/photo-1533107862482-0e6974b06bec?q=80&w=2670&auto=format&fit=crop" 
            alt="Main Trailer" 
            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-24 h-24 bg-gta-yellow text-black rounded-full flex items-center justify-center gta-border shadow-[0_0_50px_rgba(255,184,0,0.3)]"
            >
              <Play size={40} fill="black" className="ml-2" />
            </motion.button>
          </div>
          <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
             <div className="inline-block bg-gta-accent text-white px-3 py-1 text-xs font-bold uppercase mb-4 gta-skew">
                FEATURED TRAILER
             </div>
             <h4 className="font-display text-4xl uppercase gta-skew mb-2">GONNSEN TERRITORY v2.5: THE AWAKENING</h4>
             <p className="text-gray-400 font-medium">Watch the official trailer for our biggest update yet. Custom assets, new factions, and fully integrated voice depth.</p>
          </div>
        </div>

        {/* Sidebar Clips */}
        <div className="space-y-6">
          {[
            { title: "Insane Stunt Montage", duration: "03:45", views: "12K", img: "https://images.unsplash.com/photo-1542382212-321271165a6a?q=80&w=2670&auto=format&fit=crop" },
            { title: "Faction War Highlights", duration: "12:12", views: "8.5K", img: "https://images.unsplash.com/photo-1510511459019-5dee9954ff92?q=80&w=2670&auto=format&fit=crop" },
            { title: "Server Tour 2026", duration: "08:20", views: "24K", img: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=2671&auto=format&fit=crop" },
          ].map((clip, i) => (
            <div key={i} className="group flex gap-4 bg-white/5 p-3 hover:bg-white/10 transition-all gta-border-white/10 border-white/5 border cursor-pointer">
              <div className="relative w-32 h-20 flex-shrink-0 overflow-hidden bg-black">
                <img src={clip.img} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt={clip.title} referrerPolicy="no-referrer" />
                <span className="absolute bottom-1 right-1 bg-black/80 text-[10px] font-mono px-1 border border-white/20">{clip.duration}</span>
              </div>
              <div className="flex flex-col justify-center">
                <h5 className="font-display text-sm uppercase leading-tight mb-1 group-hover:text-gta-yellow transition-colors">{clip.title}</h5>
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{clip.views} VIEWS</div>
              </div>
            </div>
          ))}
          
          <div className="bg-gta-yellow p-6 gta-border mt-8">
            <h5 className="text-black font-display text-xl uppercase mb-2">SUBMIT YOUR CLIPS</h5>
            <p className="text-black/70 text-xs font-bold uppercase leading-tight mb-4">Are you a lead creator? Submit your highlights to be featured on the main page.</p>
            <a href="https://discord.gg/gonnsenterritory" className="inline-block bg-black text-white px-4 py-2 font-display text-sm uppercase gta-skew hover:bg-white hover:text-black transition-all">
              OPEN TICKET
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Advertising = () => (
  <section className="py-20 bg-black border-y-2 border-white/10">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col items-center text-center">
        <Megaphone className="text-gta-yellow mb-6" size={40} />
        <h3 className="font-display text-4xl uppercase mb-8 translate-x-[-5px]">ADVERTISE WITH US</h3>
        <div className="flex flex-wrap justify-center gap-12 opacity-50 hover:opacity-100 transition-opacity">
           <div className="font-display text-2xl grayscale group flex items-center gap-2">
              <span className="text-gta-yellow">SAMP</span>WIKI
           </div>
           <div className="font-display text-2xl grayscale group flex items-center gap-2">
              <span className="text-gta-accent">GTAV</span>MODS
           </div>
           <div className="font-display text-2xl grayscale group flex items-center gap-2">
              <span className="text-blue-500">VOICE</span>PRO
           </div>
           <div className="font-display text-2xl grayscale group flex items-center gap-2">
              <span className="text-green-500">DISCORD</span>BOTS
           </div>
        </div>
        <p className="mt-12 text-gray-400 max-w-xl text-sm uppercase tracking-widest">
           Want to showcase your community or business? <br/>
           <a href="#contact" className="text-gta-yellow underline">Contact us on discord for rates.</a>
        </p>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 bg-black border-t-4 border-gta-yellow">
    <div className="max-w-7xl mx-auto px-4 text-center">
       <div className="font-display text-4xl text-gta-yellow mb-2 gta-skew tracking-tighter">
          GONNSEN TERRITORY
       </div>
       
       <div className="flex justify-center gap-6 mb-8 mt-6">
          <a href="https://twitter.com/gonnsenterry" target="_blank" rel="noopener noreferrer" 
             className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-sm hover:bg-gta-yellow hover:text-black transition-all gta-border group">
             <Twitter size={24} className="group-hover:scale-110 transition-transform" />
          </a>
          <a href="https://instagram.com/gonnsenterritory" target="_blank" rel="noopener noreferrer" 
             className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-sm hover:bg-gta-accent hover:text-black transition-all gta-border group">
             <Instagram size={24} className="group-hover:scale-110 transition-transform" />
          </a>
          <a href="https://youtube.com/gonnsenterritory" target="_blank" rel="noopener noreferrer" 
             className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-sm hover:bg-red-600 hover:text-black transition-all gta-border group">
             <Youtube size={24} className="group-hover:scale-110 transition-transform" />
          </a>
       </div>

       <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mb-8 text-xs uppercase tracking-widest text-gray-500 font-bold">
          <a href="#" className="hover:text-gta-yellow transition-colors">Server Rules</a>
          <a href="#" className="hover:text-gta-yellow transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gta-yellow transition-colors">Admin Team</a>
          <a href="#" className="hover:text-gta-yellow transition-colors">Support</a>
       </div>

       <div className="text-[10px] text-gray-600 uppercase tracking-widest leading-relaxed">
          © 2026 Gonnsen Territory. Not affiliated with Rockstar Games or Take-Two Interactive.
          <br/>
          Designed for the Streets. Built for the Community.
       </div>
    </div>
  </footer>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [theme, setTheme] = useState('dark');
  const [userRole, setUserRole] = useState<UserRole>(UserRole.MEMBER);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div className={`min-h-screen transition-colors duration-300 selection:bg-gta-yellow selection:text-black ${theme === 'dark' ? 'bg-gta-dark text-white' : 'bg-white text-black'}`}>
      <Navbar 
        onPageChange={setCurrentPage} 
        currentPage={currentPage} 
        theme={theme} 
        toggleTheme={toggleTheme} 
        userRole={userRole}
        setUserRole={setUserRole}
      />

      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Hero />
            <IPSection />
            <Leaderboards />
            <HallOfFame />
            <VideoGallery />
            <CountdownTimer theme={theme} />
            <EventRecaps />
            <PollSection userRole={userRole} />
            <FeedbackForm />
            <Advertising />
          </motion.div>
        ) : currentPage === 'dashboard' ? (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
          >
            <AdminDashboard />
          </motion.div>
        ) : (
          <motion.div
            key="giveaway"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <GiveawayPage userRole={userRole} />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

      {/* Modern Overlay Effects */}
      <div className="fixed inset-0 pointer-events-none z-[100] border-[20px] border-black/10"></div>
      <div className={`fixed inset-0 pointer-events-none z-[100] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]`}></div>
    </div>
  );
}
