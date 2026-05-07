import { motion, AnimatePresence, useInView } from "motion/react";
import { ExternalLink, Copy, Users, ShoppingBag, Trophy, Megaphone, Calendar, Twitter, Instagram, Youtube, Clock, Zap, Play, X, ArrowUpDown, MessageSquare, Gift, Settings, ChevronRight, Moon, Sun, Plus, FileText, RefreshCw, Archive, Sliders, Trash2, History, ShieldAlert, UserMinus, VolumeX, BarChart3, Gavel, UserX } from "lucide-react";

// ... (skipping to component definition)

const EventCalendar = () => {
  const events = [
    {
      id: 1,
      title: "GROVE STREET BLOCK PARTY",
      date: "2026-05-15",
      time: "20:00 EST",
      location: "GROVE STREET",
      description: "Music, racing, and rewards. All citizens welcome.",
      type: "SOCIAL",
      image: "https://images.unsplash.com/photo-1514525253361-bee8718a74a7?w=800&q=80"
    },
    {
      id: 2,
      title: "LS CUSTOMS CAR SHOW",
      date: "2026-05-20",
      time: "19:00 EST",
      location: "LS AIRPORT HANGAR",
      description: "Show off your finest modifications. $100k prize pool.",
      type: "TOURNAMENT",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80"
    },
    {
      id: 3,
      title: "CENTRAL BANK SECURITY DRILL",
      date: "2026-05-25",
      time: "22:00 EST",
      location: "PACIFIC STANDARD BANK",
      description: "Tactical training for PD and security firms.",
      type: "POLICE",
      image: "https://images.unsplash.com/photo-1517404215738-15263e9f9178?w=800&q=80"
    }
  ];

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <Calendar className="text-gta-yellow" size={40} />
            <h2 className="font-display text-5xl uppercase gta-skew tracking-tighter">EVENT MANIFEST</h2>
          </div>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs font-mono">Synchronize your schedule with the territory operations.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {events.map((event) => (
            <motion.div 
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-black border-2 border-white/10 overflow-hidden group hover:border-gta-yellow transition-colors"
            >
              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-1/3 relative overflow-hidden h-48 md:h-auto">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" />
                  <div className="absolute top-2 left-2 bg-gta-yellow text-black px-2 py-0.5 text-[8px] font-bold uppercase">
                    {event.type}
                  </div>
                </div>
                <div className="md:w-2/3 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                       <h3 className="font-display text-2xl uppercase group-hover:text-gta-yellow transition-colors leading-tight">{event.title}</h3>
                       <div className="text-right">
                          <div className="text-xs font-bold text-white">{event.date}</div>
                          <div className="text-[10px] text-gray-500 font-bold">{event.time}</div>
                       </div>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                       <Zap size={10} className="text-gta-yellow" />
                       <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{event.location}</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-6 font-medium">{event.description}</p>
                  </div>
                  <button className="gta-button w-full py-2 text-xs">REGISTER INTEREST</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
import React, { useState, useEffect, useMemo, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

enum UserRole {
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
  MEMBER = 'MEMBER'
}

interface AuthUser {
  id: string;
  username: string;
  avatar: string | null;
  role: UserRole;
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
    <section className="py-24 bg-black border-y border-white/5 relative overflow-hidden">
      {/* Decorative vertical lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[repeating-linear-gradient(90deg,transparent,transparent_40px,#fff_40px,#fff_41px)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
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
            <div className="bg-gta-dark p-2 gta-skew inline-block mb-4 border border-white/10">
              <p className="text-gray-300 text-lg uppercase tracking-widest font-bold text-xs px-4">
                What should be our next major focus for v3.0?
              </p>
            </div>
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      charId: formData.get('charId'),
      type: formData.get('type'),
      priority: formData.get('priority'),
      intel: formData.get('intel'),
    };
    
    setStatus('submitting');
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) setStatus('success');
      else throw new Error('Submission failed');
    } catch (e) {
      console.error(e);
      setStatus('idle');
      alert("Transmission failed. Central authority unreachable.");
    }
  };

  return (
    <section className="py-24 bg-gta-dark">
      <div className="max-w-4xl mx-auto px-4 text-center">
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
            <div className="grid md:grid-cols-3 gap-4">
              <input 
                name="name"
                required
                type="text" 
                placeholder="CHARACTER NAME"
                className="w-full bg-black border-2 border-white/10 p-4 font-mono text-white focus:border-gta-yellow outline-none transition-colors"
              />
              <input 
                name="charId"
                required
                type="text" 
                placeholder="CHARACTER ID"
                className="w-full bg-black border-2 border-white/10 p-4 font-mono text-white focus:border-gta-yellow outline-none transition-colors"
              />
              <select name="type" className="w-full bg-black border-2 border-white/10 p-4 font-mono text-white focus:border-gta-yellow outline-none transition-colors">
                <option value="ISSUE">REPORT ISSUE</option>
                <option value="SUGGESTION">SUGGESTION</option>
                <option value="COMPLAINT">ADMIN COMPLAINT</option>
                <option value="UNBAN">UNBAN REQUEST</option>
              </select>
            </div>
            <select name="priority" className="w-full bg-black border-2 border-white/10 p-4 font-mono text-white focus:border-gta-yellow outline-none transition-colors">
              <option value="LOW">PRIORITY: LOW</option>
              <option value="MEDIUM">PRIORITY: MEDIUM</option>
              <option value="HIGH">PRIORITY: HIGH</option>
            </select>
            <textarea 
              name="intel"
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

const Navbar = ({ onPageChange, currentPage, theme, toggleTheme, userRole, setUserRole, onSearch, user, onLogin, onLogout }: { 
  onPageChange: (p: string) => void, 
  currentPage: string, 
  theme: string, 
  toggleTheme: () => void, 
  userRole: UserRole, 
  setUserRole: (r: UserRole) => void, 
  onSearch: (q: string) => void,
  user: AuthUser | null,
  onLogin: () => void,
  onLogout: () => void
}) => {
  const canSeeDashboard = userRole === UserRole.ADMIN || userRole === UserRole.MODERATOR;
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setIsSearchOpen(false);
  };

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
          
          {/* Role Switcher (Hidden in production or for members) */}
          {userRole === UserRole.ADMIN && (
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
          )}
        </div>

        <div className="hidden md:flex gap-8 font-display text-sm uppercase tracking-widest items-center">
          {/* Search Bar */}
          <div className="relative">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.form 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 250, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  onSubmit={handleSearch}
                  className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-black border-2 border-gta-yellow"
                >
                  <input 
                    autoFocus
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="SEARCH DATABASE..." 
                    className="w-full bg-transparent px-3 py-1 font-mono text-[10px] text-white outline-none uppercase"
                  />
                  <button type="submit" className="p-1 text-gta-yellow hover:text-white">
                    <ChevronRight size={14} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
            {!isSearchOpen && (
              <button onClick={() => setIsSearchOpen(true)} className={`p-2 hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'}`}>
                <BarChart3 size={18} />
              </button>
            )}
          </div>

          <button onClick={() => onPageChange('home')} className={`hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'} ${currentPage === 'home' ? 'text-gta-yellow!' : ''}`}>Home</button>
          <a href="#stats" className={`hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'}`}>Stats</a>
          <button onClick={() => onPageChange('events')} className={`hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'} ${currentPage === 'events' ? 'text-gta-yellow!' : ''}`}>Events</button>
          <button onClick={() => onPageChange('giveaway')} className={`hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'} ${currentPage === 'giveaway' ? 'text-gta-yellow!' : ''}`}>Giveaways</button>
          <button onClick={() => onPageChange('profile')} className={`hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'} ${currentPage === 'profile' ? 'text-gta-yellow!' : ''}`}>Profile</button>
          {canSeeDashboard && (
            <button onClick={() => onPageChange('dashboard')} className={`hover:text-gta-yellow transition-colors font-bold flex items-center gap-2 ${theme === 'light' ? 'text-black' : 'text-white'} ${currentPage === 'dashboard' ? 'text-gta-yellow!' : ''}`}>
              <Settings size={14} /> DASHBOARD
            </button>
          )}
          
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className={`p-2 hover:bg-gta-yellow hover:text-black rounded-full transition-all ${theme === 'light' ? 'text-black' : 'text-white'}`}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div 
                className="flex items-center gap-2 cursor-pointer group"
                onClick={() => onPageChange('profile')}
              >
                <div className="text-right hidden sm:block">
                  <div className="text-[10px] font-bold uppercase text-white leading-tight">{user.username}</div>
                  <div className="text-[8px] font-bold uppercase text-gta-yellow leading-tight">{user.role}</div>
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-gta-yellow overflow-hidden group-hover:scale-105 transition-transform">
                  {user.avatar ? (
                    <img src={`https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`} alt={user.username} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gta-yellow flex items-center justify-center text-black font-bold">
                      {user.username[0].toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
              <button onClick={onLogout} className="p-2 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-full border border-transparent hover:border-red-500">
                <Trash2 size={16} />
              </button>
            </div>
          ) : (
            <button onClick={() => onPageChange('login')} className="gta-button py-1 px-4 text-sm flex items-center gap-2">
              <MessageSquare size={14} /> LOGIN
            </button>
          )}
          
          <button 
            onClick={() => { if(canSeeDashboard) onPageChange('dashboard'); }}
            className={`relative p-2 hover:text-gta-yellow transition-colors ${theme === 'light' ? 'text-black' : 'text-white'}`}
          >
            <Zap size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

const AdminDashboard = ({ userRole, setUserRole }: { userRole: UserRole, setUserRole: (r: UserRole) => void }) => {
  const isAdmin = userRole === UserRole.ADMIN;
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'USERS' | 'MODERATION_LOGS' | 'GIVEAWAYS' | 'NOTIFICATIONS'>('OVERVIEW');
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);

  const isModerator = userRole === UserRole.MODERATOR || isAdmin;

  const handleKick = (name: string) => {
    alert(`SENT DISCONNECT COMMAND TO ${name.toUpperCase()}`);
    // Real implementation would call /api/moderation/kick
  };

  const handleBan = (name: string) => {
    if (!isAdmin) return;
    if (confirm(`INITIATE PERMANENT ENFORCEMENT ON ${name.toUpperCase()}?`)) {
      alert(`CITIZEN ${name.toUpperCase()} HAS BEEN EXILED FROM THE TERRITORY`);
      // Real implementation would call /api/moderation/ban
    }
  };

  // Permissions Config
  const permissions = {
    OVERVIEW: [UserRole.ADMIN, UserRole.MODERATOR],
    USERS: [UserRole.ADMIN, UserRole.MODERATOR],
    MODERATION_LOGS: [UserRole.ADMIN, UserRole.MODERATOR],
    GIVEAWAYS: [UserRole.ADMIN, UserRole.MODERATOR],
    NOTIFICATIONS: [UserRole.ADMIN, UserRole.MODERATOR],
  };

  const canAccess = (tab: keyof typeof permissions) => permissions[tab].includes(userRole);

  const [stats, setStats] = useState([
    { label: 'Player Count', value: '142', sub: '+12% from peak', icon: Users, color: 'text-gta-yellow' },
    { label: 'Server Load', value: '34%', sub: 'Healthy', icon: Zap, color: 'text-blue-400' },
    { label: 'Active Factions', value: '12', sub: '3 Conflicts Active', icon: Trophy, color: 'text-red-400' },
    { label: 'Reports', value: '4', sub: 'Pending Action', icon: MessageSquare, color: 'text-purple-400' },
  ]);

  const [lastRefreshed, setLastRefreshed] = useState(new Date());
  const [modFilter, setModFilter] = useState<string>("ALL");
  const [modSortOrder, setModSortOrder] = useState<"NEWEST" | "OLDEST">("NEWEST");

  const [players, setPlayers] = useState([
    { id: '#4201', name: 'CJ_Johnson', rank: UserRole.MEMBER, standing: 'Honored', faction: 'Grove Street', voice: 'Connected' },
    { id: '#4202', name: 'Big_Smoke', rank: UserRole.MEMBER, standing: 'Suspect', faction: 'Independent', voice: 'Disconnected' },
    { id: '#4203', name: 'Kendl_S', rank: UserRole.MODERATOR, standing: 'Neutral', faction: 'Families', voice: 'Connected' },
    { id: '#4204', name: 'Officer_Tenp', rank: UserRole.MEMBER, standing: 'Hated', faction: 'C.R.A.S.H', voice: 'Connected' },
    { id: '#4205', name: 'Ryder_Ninja', rank: UserRole.MEMBER, standing: 'Wanted', faction: 'Ballas', voice: 'Connected' },
    { id: '#0001', name: 'Admin_Vince', rank: UserRole.ADMIN, standing: 'Elite', faction: 'Staff', voice: 'Connected' },
  ]);

  const moderationLogs = [
    { id: 1, action: 'BAN', target: 'LSPD_Hater99', moderator: 'Admin_Vince', time: '2026-05-07T12:45:00', icon: ShieldAlert, color: 'text-red-500' },
    { id: 2, action: 'KICK', target: 'TrollFace22', moderator: 'Mod_Casey', time: '2026-05-07T14:20:00', icon: UserMinus, color: 'text-orange-500' },
    { id: 3, action: 'MUTE', target: 'Spammer_Bob', moderator: 'Mod_Casey', time: '2026-05-07T15:10:00', icon: VolumeX, color: 'text-yellow-500' },
    { id: 4, action: 'WARNED', target: 'Speedy_Gon', moderator: 'Admin_Vince', time: '2026-05-07T16:05:00', icon: MessageSquare, color: 'text-blue-400' },
  ];

  const filteredModLogs = useMemo(() => {
    let logs = modFilter === "ALL" ? moderationLogs : moderationLogs.filter(l => l.action === modFilter);
    return [...logs].sort((a, b) => {
      const timeA = new Date(a.time).getTime();
      const timeB = new Date(b.time).getTime();
      return modSortOrder === "NEWEST" ? timeB - timeA : timeA - timeB;
    });
  }, [modFilter, modSortOrder]);

  const changePlayerRole = async (id: string, newRole: UserRole) => {
    setIsUpdating(id);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setPlayers(prev => prev.map(p => p.id === id ? { ...p, rank: newRole } : p));
    
    // If we changed our own role (using name check or hardcoded id for demo)
    const targetPlayer = players.find(p => p.id === id);
    if (targetPlayer && targetPlayer.id === '#0001') {
      setUserRole(newRole);
    }
    
    setIsUpdating(null);
  };

  const revokeRole = (id: string) => {
    changePlayerRole(id, UserRole.MEMBER);
  };

  const graphData = [
    { time: '00:00', players: 45 },
    { time: '04:00', players: 20 },
    { time: '08:00', players: 35 },
    { time: '12:00', players: 85 },
    { time: '16:00', players: 120 },
    { time: '20:00', players: 155 },
    { time: '24:00', players: 90 },
  ];

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await fetch('/api/notifications');
        if (res.ok) setNotifications(await res.json());
      } catch (e) { console.error(e); }
    };
    fetchNotifications();
    const inv = setInterval(fetchNotifications, 10000);
    return () => clearInterval(inv);
  }, []);

  const clearNotifications = async () => {
    try {
      await fetch('/api/notifications/clear', { method: 'POST' });
      setNotifications([]);
    } catch (e) { console.error(e); }
  };

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 pb-24">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <Settings className="text-gta-yellow" size={40} />
              <h2 className="font-display text-3xl md:text-5xl uppercase gta-skew tracking-tighter">CENTRAL COMMAND</h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-500 text-[10px] font-bold uppercase border border-green-500/30">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                 Systems Operational
              </div>
              <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                 <Clock size={12} /> Live: {lastRefreshed.toLocaleTimeString()}
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 bg-black p-1 gta-border w-full lg:w-auto">
            {Object.keys(permissions).map((tab) => (
              canAccess(tab as any) && (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`flex-1 lg:flex-none px-4 py-2 text-[10px] font-bold uppercase transition-all relative ${
                    activeTab === tab ? 'bg-gta-yellow text-black' : 'text-gray-500 hover:text-white'
                  }`}
                >
                  {tab === 'MODERATION_LOGS' ? 'MOD LOGS' : tab}
                  {tab === 'NOTIFICATIONS' && notifications.length > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center text-[8px] animate-bounce border-2 border-black">
                      {notifications.length}
                    </span>
                  )}
                </button>
              )
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'OVERVIEW' && (
            <motion.div key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                 {stats.map((stat, i) => (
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
              <div className="grid lg:grid-cols-3 gap-8 mb-12">
                 {/* Active Citizens */}
                 <div className="lg:col-span-2 bg-black gta-border p-8 overflow-hidden">
                    <h3 className="font-display text-2xl uppercase mb-8 flex items-center gap-3">
                       <Users className="text-gta-yellow" /> CITIZEN OVERWATCH
                    </h3>
                    <div className="overflow-x-auto -mx-8 px-8">
                       <table className="w-full text-left font-mono text-xs min-w-[600px]">
                          <thead>
                             <tr className="border-b-2 border-white/10 bg-white/5">
                                <th className="p-4 uppercase text-gray-500 tracking-widest">ID</th>
                                <th className="p-4 uppercase text-gray-500 tracking-widest">CHARACTER</th>
                                <th className="p-4 uppercase text-gray-500 tracking-widest">STANDING</th>
                                <th className="p-4 uppercase text-gray-500 tracking-widest">FACTION</th>
                                <th className="p-4 uppercase text-gray-500 tracking-widest">VOICE</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                             {players.slice(0, 5).map((user, i) => (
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
                               </tr>
                             ))}
                          </tbody>
                       </table>
                    </div>
                 </div>

                 {/* Command Tools */}
                 <div className="bg-black gta-border p-8">
                    <h3 className="font-display text-2xl uppercase mb-8 flex items-center gap-3">
                       <Sliders className="text-gta-yellow" size={24} /> QUICK COMMANDS
                    </h3>
                    <div className="space-y-4">
                       {[
                         { label: 'Voice Enforcements', active: true },
                         { label: 'Global XP Boost', active: true },
                         { label: 'Maintenance Mode', active: false },
                       ].map((tool, i) => (
                         <div key={i} className="flex items-center justify-between p-4 bg-white/5 group border-l-4 border-transparent hover:border-gta-yellow transition-all">
                            <div className="font-display text-sm uppercase group-hover:text-gta-yellow transition-colors">{tool.label}</div>
                            <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${tool.active ? 'bg-gta-yellow' : 'bg-gray-700'}`}>
                               <div className={`absolute top-0.5 w-4 h-4 bg-black transition-all ${tool.active ? 'right-0.5' : 'left-0.5'}`}></div>
                            </div>
                         </div>
                       ))}
                       {isAdmin && <button className="w-full gta-button py-2 text-xs mt-4">EMERGENCY REBOOT</button>}
                    </div>
                 </div>
              </div>

              {/* Player Flow Graph */}
              <div className="bg-black gta-border p-8">
                  <h3 className="font-display text-2xl uppercase mb-8 flex items-center gap-3">
                     <BarChart3 className="text-gta-yellow" /> POPULATION FLOW
                  </h3>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={graphData}>
                        <defs>
                          <linearGradient id="colorPlayers" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FBFF00" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#FBFF00" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis dataKey="time" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#000', border: '2px solid #FBFF00', borderRadius: '0px' }} />
                        <Area type="monotone" dataKey="players" stroke="#FBFF00" strokeWidth={3} fillOpacity={1} fill="url(#colorPlayers)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'USERS' && canAccess('USERS') && (
            <motion.div key="users" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
               <div className="bg-black gta-border p-8 overflow-hidden">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <h3 className="font-display text-3xl uppercase flex items-center gap-3">
                       <Users className="text-gta-yellow" size={28} /> CITIZEN ADMINISTRATION
                    </h3>
                  </div>
                  <div className="overflow-x-auto -mx-8 px-8">
                    <table className="w-full text-left font-mono text-xs min-w-[800px]">
                       <thead>
                          <tr className="border-b-2 border-white/10 bg-white/5 uppercase text-gray-500 tracking-widest text-[10px]">
                             <th className="p-4">CITIZEN</th>
                             <th className="p-4">CURRENT RANK</th>
                             <th className="p-4">ACTIONS</th>
                             <th className="p-4 text-right">COMMANDS</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-white/5">
                          {players.map((p) => (
                            <tr key={p.id} className="hover:bg-white/5 transition-colors">
                               <td className="p-4">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 bg-gta-yellow/10 flex items-center justify-center border border-gta-yellow/20">
                                        <Users size={16} className="text-gta-yellow" />
                                     </div>
                                     <div>
                                        <div className="font-bold uppercase text-sm">{p.name}</div>
                                        <div className="text-[10px] text-gray-600 font-bold">{p.id}</div>
                                     </div>
                                  </div>
                               </td>
                               <td className="p-4">
                                  <span className={`px-3 py-1 font-bold text-[10px] uppercase border ${
                                   p.rank === UserRole.ADMIN ? 'border-red-500/50 text-red-500' :
                                   p.rank === UserRole.MODERATOR ? 'border-gta-yellow/50 text-gta-yellow' :
                                   'border-gray-500/50 text-gray-500'
                                  }`}>
                                     {p.rank}
                                  </span>
                               </td>
                               <td className="p-4">
                                  <div className="flex flex-wrap gap-1">
                                    {isAdmin ? (
                                      (Object.values(UserRole) as UserRole[]).map(role => {
                                        const isActive = p.rank === role;
                                        return (
                                          <button 
                                            key={role}
                                            onClick={() => changePlayerRole(p.id, role)}
                                            disabled={p.id === '#0001' && role !== UserRole.ADMIN || isUpdating === p.id}
                                            className={`px-3 py-1.5 text-[8px] font-bold uppercase transition-all gta-skew border ${
                                              isActive 
                                                ? 'bg-gta-yellow text-black border-gta-yellow' 
                                                : 'bg-black/40 text-gray-400 border-white/10 hover:border-white hover:text-white'
                                            } disabled:opacity-30 flex items-center gap-1`}
                                          >
                                            {isUpdating === p.id && isActive && <RefreshCw size={8} className="animate-spin" />}
                                            {role}
                                          </button>
                                        );
                                      })
                                    ) : (
                                      <div className="text-[8px] font-bold text-gray-600 uppercase italic">Rank Management Restricted</div>
                                    )}
                                  </div>
                               </td>
                               <td className="p-4 text-right">
                                  <div className="flex justify-end gap-3 text-gray-400">
                                     {isModerator && (
                                       <button onClick={() => handleKick(p.name)} className="hover:text-gta-yellow flex flex-col items-center gap-1" title="KICK">
                                         <UserX size={16} />
                                         <span className="text-[6px] font-bold uppercase">KICK</span>
                                       </button>
                                     )}
                                     {isAdmin && (
                                       <button onClick={() => handleBan(p.name)} className="hover:text-red-600 flex flex-col items-center gap-1" title="BAN">
                                         <Gavel size={16} />
                                         <span className="text-[6px] font-bold uppercase">BAN</span>
                                       </button>
                                     )}
                                     {isAdmin && (
                                       <button onClick={() => revokeRole(p.id)} className="hover:text-gray-200 flex flex-col items-center gap-1" title="REVOKE">
                                         <Trash2 size={16} />
                                         <span className="text-[6px] font-bold uppercase">REVOKE</span>
                                       </button>
                                     )}
                                     <button className="hover:text-gta-yellow flex flex-col items-center gap-1" title="LOGS">
                                       <History size={16} />
                                       <span className="text-[6px] font-bold uppercase">LOGS</span>
                                     </button>
                                  </div>
                               </td>
                            </tr>
                          ))}
                       </tbody>
                    </table>
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'MODERATION_LOGS' && canAccess('MODERATION_LOGS') && (
            <motion.div key="mod-logs" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
               <div className="bg-black gta-border p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <h3 className="font-display text-2xl uppercase flex items-center gap-3">
                       <ShieldAlert className="text-gta-yellow" /> MODERATION LOGS
                    </h3>
                    <div className="flex gap-2">
                      <select value={modFilter} onChange={(e) => setModFilter(e.target.value)} className="bg-black border border-white/10 text-[10px] font-bold uppercase p-1">
                        <option value="ALL">ALL TYPES</option>
                        <option value="BAN">BAN</option>
                        <option value="KICK">KICK</option>
                      </select>
                      <button onClick={() => setModSortOrder(p => p === "NEWEST" ? "OLDEST" : "NEWEST")} className="bg-black border border-white/10 text-[10px] uppercase p-1 px-2">
                        {modSortOrder}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                     {filteredModLogs.map((log) => (
                       <div key={log.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white/5 border border-white/10 gap-4">
                          <div className="flex items-center gap-4">
                             <div className={`${log.color}`}><log.icon size={20} /></div>
                             <div>
                                <div className="flex items-center gap-2">
                                   <span className={`font-bold uppercase text-[10px] ${log.color}`}>{log.action}</span>
                                   <span className="text-white font-display text-sm uppercase">{log.target}</span>
                                </div>
                                <div className="text-[10px] text-gray-500 font-bold uppercase">BY {log.moderator}</div>
                             </div>
                          </div>
                          <div className="text-gray-500 font-mono text-[10px] text-right">{new Date(log.time).toLocaleString()}</div>
                       </div>
                     ))}
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'NOTIFICATIONS' && (
            <motion.div key="notifications" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
               <div className="bg-black gta-border p-8">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="font-display text-2xl uppercase flex items-center gap-3">
                       <Zap className="text-gta-yellow" /> ADMIN NOTIFICATIONS
                    </h3>
                    <button onClick={clearNotifications} className="text-[10px] font-bold uppercase text-red-500 hover:underline">
                      CLEAR ALL
                    </button>
                  </div>
                  <div className="space-y-4">
                    {notifications.map(n => (
                      <div key={n.id} className={`p-4 bg-white/5 border-l-4 ${n.priority === 'HIGH' ? 'border-red-600' : 'border-gta-yellow'} hover:bg-white/10 transition-all`}>
                        <div className="flex justify-between items-start mb-1">
                          <span className={`text-[8px] font-bold uppercase px-2 py-0.5 rounded ${n.priority === 'HIGH' ? 'bg-red-600' : 'bg-gta-yellow text-black'}`}>
                            {n.type} • {n.priority}
                          </span>
                          <span className="text-[8px] text-gray-600 font-mono">{new Date(n.time).toLocaleString()}</span>
                        </div>
                        <h4 className="font-display text-xl uppercase mb-1">{n.title}</h4>
                        <p className="text-xs text-gray-400 font-medium">{n.message}</p>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <div className="text-center py-16 opacity-30 grayscale">
                        <Archive size={64} className="mx-auto mb-4" />
                        <div className="font-display text-2xl uppercase">INBOX EMPTY</div>
                        <p className="text-[10px] font-bold tracking-widest">Awaiting central authority intel...</p>
                      </div>
                    )}
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'GIVEAWAYS' && canAccess('GIVEAWAYS') && (
            <motion.div key="giveaways" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
               <div className="bg-gta-yellow p-8 gta-border text-black">
                 <h3 className="font-display text-2xl uppercase mb-6">LOOT ADMINISTRATION</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <button className="bg-black text-white p-4 font-display text-lg uppercase skew-x-[-10deg] flex items-center justify-center gap-2">
                      <Plus size={20} /> CREATE DROP
                    </button>
                    <button className="bg-black text-white p-4 font-display text-lg uppercase skew-x-[-10deg] flex items-center justify-center gap-2">
                       <FileText size={20} /> WINNER LOGS
                    </button>
                    {isAdmin && (
                      <>
                        <button className="bg-red-600 text-white p-4 font-display text-lg uppercase skew-x-[-10deg] flex items-center justify-center gap-2 hover:bg-black transition-colors border-none">
                           <Trash2 size={20} /> CLEAR ACTIVE GIVEAWAYS
                        </button>
                        <button className="bg-black text-white p-4 font-display text-lg uppercase skew-x-[-10deg] flex items-center justify-center gap-2">
                           <RefreshCw size={20} /> RESET TIMERS
                        </button>
                      </>
                    )}
                 </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const LoginPage = ({ onPageChange, onLogin }: { onPageChange: (p: string) => void, onLogin: () => void }) => {
  return (
    <div className="pt-24 min-h-screen flex items-center justify-center px-4 text-white">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black max-w-md w-full p-10 gta-border-white relative"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gta-yellow text-black flex items-center justify-center mx-auto mb-6 gta-skew">
            <Settings size={32} />
          </div>
          <h2 className="font-display text-4xl uppercase gta-skew tracking-tighter">CENTRAL LOGIN</h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-2">Authorized Personnel Only</p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={onLogin}
            className="w-full bg-[#5865F2] text-white py-4 font-display text-lg uppercase flex items-center justify-center gap-3 gta-skew hover:bg-[#4752C4] transition-all"
          >
            <MessageSquare size={20} /> LOGIN WITH DISCORD
          </button>

          <div className="flex items-center gap-4 py-4">
            <div className="flex-1 h-[1px] bg-white/10"></div>
            <div className="text-[10px] font-bold text-gray-500 uppercase">OR COMMAND ACCESS</div>
            <div className="flex-1 h-[1px] bg-white/10"></div>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onPageChange('home'); }}>
            <div>
              <label className="text-[10px] text-gta-yellow font-bold uppercase mb-1 block">Username / Email</label>
              <input 
                type="text" 
                placeholder="ENTER CREDENTIALS..."
                className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] text-gta-yellow font-bold uppercase mb-1 block">Pass-Code</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none transition-colors"
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <button 
                type="button"
                onClick={() => onPageChange('forgot-password')}
                className="text-[10px] font-bold text-gray-500 uppercase hover:text-gta-yellow transition-colors"
              >
                Lost Credential?
              </button>
              <button 
                type="button"
                onClick={() => onPageChange('register')}
                className="text-[10px] font-bold text-gta-yellow uppercase hover:underline transition-colors"
              >
                Request Access
              </button>
            </div>

            <button type="submit" className="gta-button w-full py-4 text-xl">
              INITIALIZE SESSION
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

const RegisterPage = ({ onPageChange }: { onPageChange: (p: string) => void }) => {
  return (
    <div className="pt-24 min-h-screen flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-gta-dark max-w-2xl w-full p-10 gta-border-white relative"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gta-yellow text-black flex items-center justify-center mx-auto mb-6 gta-skew">
            <Users size={32} />
          </div>
          <h2 className="font-display text-4xl uppercase gta-skew tracking-tighter">CITIZEN ENROLLMENT</h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-2">Request Identification in the Territory</p>
        </div>

        <form className="grid md:grid-cols-2 gap-6" onSubmit={(e) => { e.preventDefault(); onPageChange('login'); }}>
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-gta-yellow uppercase border-b border-gta-yellow/20 pb-1">ACCOUNT DATA</h3>
            <div>
              <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Username</label>
              <input type="text" className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none" />
            </div>
            <div>
              <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Email Intelligence</label>
              <input type="email" className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none" />
            </div>
            <div>
              <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Pass-Code</label>
              <input type="password" placeholder="••••••••" className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none" />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-gta-yellow uppercase border-b border-gta-yellow/20 pb-1">IDENTITY INTEL</h3>
            <div>
              <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Character Full Name</label>
              <input type="text" placeholder="John_Doe" className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none" />
            </div>
            <div>
              <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Origin City</label>
              <select className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none">
                <option>LOS SANTOS</option>
                <option>SAN FIERRO</option>
                <option>LAS VENTURAS</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Referral Intel</label>
              <input type="text" placeholder="Who recruited you?" className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none" />
            </div>
          </div>

          <div className="md:col-span-2 mt-4 space-y-4">
            <div className="flex items-center gap-3 bg-white/5 p-4 border border-white/10">
              <input type="checkbox" id="terms" className="w-4 h-4 accent-gta-yellow" required />
              <label htmlFor="terms" className="text-[10px] font-bold text-gray-400 uppercase leading-tight">
                I ACKNOWLEDGE THE TERRITORY RULES AND CONSENT TO VOICE MONITORING FOR ROLEPLAY INTEGRITY.
              </label>
            </div>
            <button type="submit" className="gta-button w-full py-4 text-xl">
              SUBMIT APPLICATION
            </button>
            <p className="text-center text-[10px] font-bold text-gray-500 uppercase">
              Already Identified? <button type="button" onClick={() => onPageChange('login')} className="text-gta-yellow hover:underline">Access Command</button>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const ForgotPasswordPage = ({ onPageChange }: { onPageChange: (p: string) => void }) => {
  return (
    <div className="pt-24 min-h-screen flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-black max-w-md w-full p-10 gta-border-white relative"
      >
        <div className="text-center mb-8">
           <div className="w-16 h-16 bg-red-600 text-white flex items-center justify-center mx-auto mb-6 gta-skew">
            <ShieldAlert size={32} />
          </div>
          <h2 className="font-display text-4xl uppercase gta-skew tracking-tighter text-red-500">LOST CREDENTIAL</h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-2">Initiate Recovery Transmission</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onPageChange('reset-password'); }}>
          <div>
            <label className="text-[10px] text-gray-400 font-bold uppercase mb-1 block">Registered Intelligence Email</label>
            <input 
              type="email" 
              placeholder="AGENT@DOMAIN.COM"
              className="w-full bg-white/5 border-2 border-white/10 p-3 font-mono text-white focus:border-red-500 outline-none transition-colors"
              required
            />
          </div>

          <button type="submit" className="w-full bg-red-600 text-white py-4 font-display text-xl uppercase gta-skew hover:bg-white hover:text-red-600 transition-all">
            TRANSMIT RESET LINK
          </button>
          
          <button 
            type="button"
            onClick={() => onPageChange('login')}
            className="w-full text-[10px] font-bold text-gray-500 uppercase hover:text-white transition-colors"
          >
            Return to Command Center
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const ResetPasswordPage = ({ onPageChange }: { onPageChange: (p: string) => void }) => {
  return (
    <div className="pt-24 min-h-screen flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gta-dark max-w-md w-full p-10 gta-border-white relative"
      >
        <div className="text-center mb-8">
           <div className="w-16 h-16 bg-green-600 text-white flex items-center justify-center mx-auto mb-6 gta-skew">
            <Zap size={32} />
          </div>
          <h2 className="font-display text-4xl uppercase gta-skew tracking-tighter">NEW PASS-CODE</h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-2">Re-Securing your Identity</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onPageChange('login'); }}>
          <div>
            <label className="text-[10px] text-gta-yellow font-bold uppercase mb-1 block">Enter New Pass-Code</label>
            <input type="password" placeholder="••••••••" className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none" />
          </div>
          <div>
            <label className="text-[10px] text-gta-yellow font-bold uppercase mb-1 block">Confirm Pass-Code</label>
            <input type="password" placeholder="••••••••" className="w-full bg-black border-2 border-white/10 p-3 font-mono text-white focus:border-gta-yellow outline-none" />
          </div>

          <button type="submit" className="gta-button w-full py-4 text-xl mt-4">
            UPDATE SECURITY
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const ProfilePage = ({ user }: { user: AuthUser | null }) => {
  const [stats] = useState([
    { label: 'REPUTATION', value: '4.8k', color: 'text-gta-yellow' },
    { label: 'CASH', value: '$1.2M', color: 'text-green-500' },
    { label: 'KILLS', value: '142', color: 'text-red-500' },
    { label: 'PLAYTIME', value: '245H', color: 'text-blue-400' },
  ]);

  const [dossier] = useState([
    { key: 'CITIZEN ID', val: user?.id ? `#${user.id.slice(-4)}` : '#4201' },
    { key: 'CHARACTER', val: user?.username || 'CJ_Johnson' },
    { key: 'STANDING', val: 'HONORED' },
    { key: 'FACTION', val: 'GROVE STREET' },
    { key: 'ORIGIN', val: 'LOS SANTOS' },
    { key: 'RANK', val: user?.role === UserRole.ADMIN ? 'KINGPIN' : 'SOLDIER' },
  ]);

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 pb-24">
        {!user && (
          <div className="bg-red-500/10 border border-red-500/20 p-4 mb-8 text-red-500 font-bold uppercase text-[10px] tracking-widest text-center">
            WARNING: ACCESSING RAW DATABASE. NO ENCRYPTION DETECTED.
          </div>
        )}
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar / Avatar */}
          <div className="md:w-1/3 lg:w-1/4">
             <div className="bg-black gta-border p-6 mb-8 text-center">
                <div className="aspect-square bg-gta-yellow/10 border-4 border-gta-yellow flex items-center justify-center mb-6 relative group overflow-hidden">
                   {user?.avatar ? (
                     <img 
                       src={`https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256`} 
                       alt={user.username} 
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                     />
                   ) : (
                     <Users size={120} className="text-gta-yellow opacity-40 group-hover:scale-110 transition-transform" />
                   )}
                   <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
                   <div className="absolute bottom-4 left-0 w-full px-2">
                      <span className="font-display text-2xl uppercase shadow-black drop-shadow-lg break-all">
                        {user?.username || 'CJ_Johnson'}
                      </span>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                   <button className="bg-white/5 border border-white/10 p-2 text-[8px] font-bold uppercase hover:bg-white hover:text-black transition-all">EDIT PHOTO</button>
                   <button className="bg-white/5 border border-white/10 p-2 text-[8px] font-bold uppercase hover:bg-white hover:text-black transition-all">SETTINGS</button>
                </div>
             </div>

             <div className="bg-black gta-border p-6">
                <h3 className="text-xs font-bold text-gta-yellow uppercase mb-4 flex items-center gap-2">
                  <ShieldAlert size={14} /> SECURITY STATUS
                </h3>
                <div className="space-y-3">
                   <div className="flex justify-between items-center bg-green-600/10 p-2 border border-green-600/30">
                      <span className="text-[10px] font-bold uppercase text-green-500">2FA ENCRYPTED</span>
                      <Zap size={12} className="text-green-500" />
                   </div>
                   <div className="flex justify-between items-center bg-white/5 p-2 border border-white/10 opacity-50">
                      <span className="text-[10px] font-bold uppercase text-gray-500">EMAIL VERIFIED</span>
                      <Clock size={12} className="text-gray-500" />
                   </div>
                </div>
             </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
             <div className="bg-black gta-border p-8 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                   <Trophy size={200} />
                </div>
                <h3 className="font-display text-4xl uppercase mb-8 flex items-center gap-3 relative z-10">
                   <FileText size={32} className="text-gta-yellow" /> CITIZEN DOSSIER
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                   {dossier.map(d => (
                     <div key={d.key} className="border-b border-white/10 pb-2">
                        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">{d.key}</div>
                        <div className="font-display text-2xl uppercase">{d.val}</div>
                     </div>
                   ))}
                </div>
             </div>

             <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map(s => (
                  <div key={s.label} className="bg-black gta-border p-6 hover:bg-white/5 transition-all">
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">{s.label}</div>
                    <div className={`font-display text-4xl ${s.color}`}>{s.value}</div>
                  </div>
                ))}
             </div>

             <div className="bg-black gta-border p-8">
                <h3 className="font-display text-2xl uppercase mb-6 flex items-center gap-2">
                  <Archive size={24} className="text-gta-yellow" /> RECENT MANIFESTS
                </h3>
                <div className="space-y-4">
                   {[
                     { event: 'BANK HEIST', date: '2026-05-02', result: 'SUCCESS', xp: '+450' },
                     { event: 'GIVEAWAY ENTRY', date: '2026-04-30', result: 'ENTERED', xp: '0' },
                     { event: 'STREET RACE', date: '2026-04-28', result: '2nd PLACE', xp: '+200' },
                   ].map((log, i) => (
                     <div key={i} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 hover:border-gta-yellow transition-all group">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 bg-gta-yellow/10 flex items-center justify-center border border-gta-yellow/20 group-hover:bg-gta-yellow group-hover:text-black transition-colors">
                              <Zap size={18} />
                           </div>
                           <div>
                              <div className="font-display text-lg uppercase">{log.event}</div>
                              <div className="text-[10px] text-gray-500 font-bold uppercase">{log.date}</div>
                           </div>
                        </div>
                        <div className="text-right">
                           <div className="font-bold text-green-500 text-xs">{log.xp} XP</div>
                           <div className="text-[10px] text-gray-400 font-bold uppercase">{log.result}</div>
                        </div>
                     </div>
                   ))}
                </div>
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
                   
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      const prize = (e.currentTarget.elements[0] as HTMLInputElement).value;
                      try {
                        const res = await fetch('/api/giveaways/apply', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ prize })
                        });
                        if (res.ok) {
                          setShowApply(false);
                          alert("REQUISITION TRANSMITTED");
                        }
                      } catch (err) { console.error(err); }
                    }} className="space-y-4 text-left">
                      <div className="space-y-1">
                        <label className="text-[10px] text-gta-yellow font-bold uppercase">Prize Details</label>
                        <input className="w-full bg-black border-2 border-white/10 p-3 outline-none focus:border-gta-yellow" placeholder="What are you giving away?" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-gta-yellow font-bold uppercase">Why host?</label>
                        <textarea className="w-full bg-black border-2 border-white/10 p-3 outline-none focus:border-gta-yellow h-24" placeholder="Briefly explain your intent"></textarea>
                      </div>
                      <button type="submit" className="gta-button w-full mt-8">SUBMIT REQUISITION</button>
                    </form>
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
             <div className="relative group max-w-sm">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={copyToClipboard} 
                  className="bg-black text-white p-4 font-mono text-lg flex items-center justify-between cursor-pointer border-4 border-black hover:bg-white hover:text-black transition-all group/ip"
                >
                  <span className="truncate">{serverIP}</span>
                  <div className="flex items-center gap-2">
                    <Copy size={20} className={copied ? "text-gta-yellow" : "text-gray-400 group-hover/ip:text-black"} />
                  </div>
                </motion.div>
                
                <AnimatePresence>
                  {copied && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-2 text-[10px] font-bold uppercase gta-skew border border-white/20 whitespace-nowrap shadow-2xl z-50 shadow-black"
                    >
                      <div className="flex items-center gap-2">
                        <Zap size={10} className="text-gta-yellow fill-gta-yellow" />
                        IP COPIED TO CLIPBOARD
                      </div>
                      {/* Arrow */}
                      <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2 h-2 bg-black rotate-45 border-r border-b border-white/20"></div>
                    </motion.div>
                  )}
                </AnimatePresence>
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

const VideoGallery = () => {
  const clips = [
    { 
      id: 1,
      title: "GONNSEN TERRITORY v2.5: THE AWAKENING", 
      desc: "Watch the official trailer for our biggest update yet. Custom assets, new factions, and fully integrated voice depth.",
      duration: "02:15", 
      views: "45K", 
      img: "https://images.unsplash.com/photo-1533107862482-0e6974b06bec?q=80&w=2670&auto=format&fit=crop",
      tag: "OFFICIAL TRAILER"
    },
    { 
      id: 2,
      title: "Insane Stunt Montage", 
      desc: "The community's best gravity-defying moments captured in cinematic 4K.",
      duration: "03:45", 
      views: "12K", 
      img: "https://images.unsplash.com/photo-1542382212-321271165a6a?q=80&w=2670&auto=format&fit=crop",
      tag: "COMMUNITY STUNTS"
    },
    { 
      id: 3,
      title: "Faction War Highlights", 
      desc: "Intense territorial disputes and tactical voice coordination in action.",
      duration: "12:12", 
      views: "8.5K", 
      img: "https://images.unsplash.com/photo-1510511459019-5dee9954ff92?q=80&w=2670&auto=format&fit=crop",
      tag: "WAR LOGS"
    },
    { 
      id: 4,
      title: "Server Tour 2026", 
      desc: "Explore the new districts and social hubs added in the last expansion.",
      duration: "08:20", 
      views: "24K", 
      img: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=2671&auto=format&fit=crop",
      tag: "EXPLORATION"
    },
  ];

  const [activeVideo, setActiveVideo] = useState(clips[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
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
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeVideo.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                src={activeVideo.img} 
                alt={activeVideo.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-24 h-24 bg-gta-yellow text-black rounded-full flex items-center justify-center gta-border shadow-[0_0_50px_rgba(255,184,0,0.3)] z-20"
              >
                {isPlaying ? <X size={40} /> : <Play size={40} fill="black" className="ml-2" />}
              </motion.button>
              
              {isPlaying && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-8 text-center z-10">
                  <div className="w-16 h-16 border-4 border-gta-yellow border-t-transparent rounded-full animate-spin mb-4"></div>
                  <h5 className="font-display text-2xl gta-yellow">ENCRYPTING STREAM...</h5>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-2">Loading tactical footage from central database</p>
                </div>
              )}
            </div>

            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent">
               <div className="inline-block bg-gta-accent text-white px-3 py-1 text-xs font-bold uppercase mb-4 gta-skew">
                  {activeVideo.id === 1 ? 'FEATURED TRAILER' : activeVideo.tag}
               </div>
               <h4 className="font-display text-4xl uppercase gta-skew mb-2">{activeVideo.title}</h4>
               <p className="text-gray-400 font-medium">{activeVideo.desc}</p>
            </div>
          </div>

          {/* Sidebar Clips */}
          <div className="space-y-6">
            <div className="max-h-[600px] overflow-y-auto pr-2 custom-scrollbar space-y-4">
              {clips.map((clip) => (
                <div 
                  key={clip.id} 
                  onClick={() => {
                    setActiveVideo(clip);
                    setIsPlaying(false);
                  }}
                  className={`group flex gap-4 p-3 transition-all gta-border border-2 cursor-pointer ${
                    activeVideo.id === clip.id 
                    ? 'bg-white/10 border-gta-yellow' 
                    : 'bg-white/5 border-transparent hover:bg-white/10'
                  }`}
                >
                  <div className="relative w-32 h-20 flex-shrink-0 overflow-hidden bg-black">
                    <img src={clip.img} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt={clip.title} referrerPolicy="no-referrer" />
                    <span className="absolute bottom-1 right-1 bg-black/80 text-[10px] font-mono px-1 border border-white/20">{clip.duration}</span>
                    {activeVideo.id === clip.id && (
                      <div className="absolute top-1 right-1">
                        <div className="flex gap-0.5">
                           {[1, 2, 3].map(i => (
                             <div key={i} className={`w-1 bg-gta-yellow rounded-full animate-[bounce_1s_infinite]`} style={{ animationDelay: `${i*0.2}s` }}></div>
                           ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center">
                    <h5 className={`font-display text-sm uppercase leading-tight mb-1 transition-colors ${activeVideo.id === clip.id ? 'text-gta-yellow' : 'group-hover:text-gta-yellow'}`}>{clip.title}</h5>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{clip.views} VIEWS</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-gta-yellow p-6 gta-border mt-4">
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
};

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
  const [user, setUser] = useState<AuthUser | null>(null);
  const [userRole, setUserRole] = useState<UserRole>(UserRole.MEMBER);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log("GLOBAL SEARCH TRIGGERED:", query);
  };

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const userData = await res.json();
          setUser(userData);
          setUserRole(userData.role);
        }
      } catch (e) {
        console.error("Auth check failed", e);
      }
    };
    fetchMe();
  }, []);

  const loginWithDiscord = async () => {
    try {
      const res = await fetch('/api/auth/discord/url');
      const { url } = await res.json();

      const width = 500;
      const height = 800;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;
      const popup = window.open(url, 'Discord Login', `width=${width},height=${height},left=${left},top=${top}`);

      const handleMessage = async (event: MessageEvent) => {
        if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
          window.removeEventListener('message', handleMessage);
          popup?.close();
          // Fetch user data again
          const meRes = await fetch('/api/auth/me');
          if (meRes.ok) {
            const userData = await meRes.json();
            setUser(userData);
            setUserRole(userData.role);
            setCurrentPage('home');
          }
        }
      };
      window.addEventListener('message', handleMessage);
    } catch (e) {
      console.error("Login failed", e);
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setUserRole(UserRole.MEMBER);
      setCurrentPage('home');
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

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
        onSearch={handleSearch}
        user={user}
        onLogin={loginWithDiscord}
        onLogout={logout}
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
            <AdminDashboard userRole={userRole} setUserRole={setUserRole} />
          </motion.div>
        ) : currentPage === 'giveaway' ? (
          <motion.div
            key="giveaway"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <GiveawayPage userRole={userRole} />
          </motion.div>
        ) : currentPage === 'login' ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoginPage onPageChange={setCurrentPage} onLogin={loginWithDiscord} />
          </motion.div>
        ) : currentPage === 'register' ? (
          <motion.div
            key="register"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <RegisterPage onPageChange={setCurrentPage} />
          </motion.div>
        ) : currentPage === 'events' ? (
          <motion.div
            key="events"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <EventCalendar />
          </motion.div>
        ) : currentPage === 'forgot-password' ? (
          <motion.div
            key="forgot-password"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ForgotPasswordPage onPageChange={setCurrentPage} />
          </motion.div>
        ) : currentPage === 'reset-password' ? (
          <motion.div
            key="reset-password"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ResetPasswordPage onPageChange={setCurrentPage} />
          </motion.div>
        ) : currentPage === 'profile' ? (
          <motion.div
            key="profile"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <ProfilePage user={user} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Footer />

      {/* Modern Overlay Effects */}
      <div className="fixed inset-0 pointer-events-none z-[100] border-[20px] border-black/10"></div>
      <div className={`fixed inset-0 pointer-events-none z-[100] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]`}></div>
    </div>
  );
}
