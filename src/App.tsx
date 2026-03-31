import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Navigation, 
  AlertTriangle, 
  Bus, 
  TrendingUp, 
  Search, 
  Info,
  ChevronRight,
  Activity,
  ShieldAlert,
  Clock,
  CloudRain,
  RefreshCw,
  Zap,
  Waves,
  Utensils,
  Palmtree
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { getMobilityInsights, getRoutePlanning } from './services/geminiService';
import { MobilityInsights, TrafficData } from './types';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_TRAFFIC_DATA: TrafficData[] = [
  { time: '06:00', congestion: 20 },
  { time: '08:00', congestion: 85 },
  { time: '10:00', congestion: 60 },
  { time: '12:00', congestion: 45 },
  { time: '14:00', congestion: 55 },
  { time: '16:00', congestion: 75 },
  { time: '18:00', congestion: 95 },
  { time: '20:00', congestion: 40 },
  { time: '22:00', congestion: 15 },
];

export default function App() {
  const [location, setLocation] = useState('Kochi');
  const [destination, setDestination] = useState('');
  const [avoidTolls, setAvoidTolls] = useState(false);
  const [avoidFloods, setAvoidFloods] = useState(false);
  const [womenSafetyMode, setWomenSafetyMode] = useState(false);
  const [pedestrianSafety, setPedestrianSafety] = useState(false);
  const [findFuel, setFindFuel] = useState(false);
  const [findEV, setFindEV] = useState(false);
  const [findFood, setFindFood] = useState(false);
  const [findTourist, setFindTourist] = useState(false);
  const [nearbyServices, setNearbyServices] = useState<{ type: 'fuel' | 'ev' | 'food' | 'tourist', results: string[] } | null>(null);
  const [monsoonMode, setMonsoonMode] = useState(false);
  const [sosActive, setSosActive] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [insights, setInsights] = useState<MobilityInsights | null>(null);
  const [routePlan, setRoutePlan] = useState<{ estimatedTime: string; routeDetails: string; primaryMode: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'route' | 'nearby'>('home');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const TRAVEL_TEMPLATES = [
    { id: 'commute', title: 'Daily Commute', icon: Bus, desc: 'Optimized for Metro & KSRTC', color: 'bg-blue-500' },
    { id: 'airport', title: 'Airport Transfer', icon: Navigation, desc: 'Cochin/TVM Airport routes', color: 'bg-purple-500' },
    { id: 'food', title: 'Food Trail', icon: Utensils, desc: 'Authentic Kerala delicacies', color: 'bg-yellow-500' },
    { id: 'sightseeing', title: 'Sightseeing', icon: Palmtree, desc: 'Must-visit Kerala landmarks', color: 'bg-teal-500' },
    { id: 'weekend', title: 'Weekend Trip', icon: MapPin, desc: 'Munnar/Alleppey getaways', color: 'bg-green-500' },
    { id: 'emergency', title: 'Emergency', icon: ShieldAlert, desc: 'Fastest hospital/police paths', color: 'bg-red-500' },
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const context = `Focus on peak hour congestion, public transport integration, and potential waterlogging. 
      ${findFuel ? "Also include nearby reputable petrol stations." : ""} 
      ${findEV ? "Also include nearby EV charging hubs." : ""}
      ${findFood ? "Also include popular local food spots and authentic Kerala restaurants." : ""}
      ${findTourist ? "Also include must-visit tourist attractions and landmarks." : ""}`;
      const data = await getMobilityInsights(location, context, monsoonMode);
      setInsights(data);
    } catch (error) {
      console.error("Error fetching insights:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoutePlan = async () => {
    if (!destination) return;
    setLoading(true);
    try {
      const preferences = `Fastest route using public transport where possible. 
      ${avoidTolls ? "Strictly avoid any toll roads." : ""} 
      ${avoidFloods || monsoonMode ? "Strictly avoid any flooded or waterlogged roads." : ""}
      ${womenSafetyMode ? "Prioritize well-lit, populated main roads for safety. Avoid isolated shortcuts." : ""}
      ${pedestrianSafety ? "Highlight school zones and busy markets. Prioritize pedestrian-friendly routes." : ""}
      ${findFuel ? "Find Fuel: Suggest routes that pass near reputable petrol stations." : ""}
      ${findEV ? "Find EV: Suggest routes that pass near EV charging hubs." : ""}`;
      const plan = await getRoutePlanning(location, destination, preferences);
      setRoutePlan(plan);
      setActiveTab('route');
    } catch (error) {
      console.error("Error planning route:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, [location, monsoonMode]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${monsoonMode ? 'bg-[#E5E7EB]' : 'bg-[#F5F5F7]'} text-[#1D1D1F] font-sans`}>
      {/* Header */}
      <header className={`bg-white border-b border-gray-200 sticky top-0 z-50 transition-all duration-500 ${monsoonMode ? 'border-blue-300' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg transition-colors duration-500 ${monsoonMode ? 'bg-blue-800 shadow-inner' : 'bg-blue-600'}`}>
              <Navigation className="text-white w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold tracking-tight leading-none">Kerala Mobility AI</h1>
              <div className="flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 text-gray-400" />
                <span className="text-[10px] text-gray-500 font-mono">
                  {currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={() => {
                setSosActive(true);
                setTimeout(() => setSosActive(false), 3000);
                // In a real app, this would trigger an emergency alert
                alert("EMERGENCY SOS ACTIVATED: Your location has been shared with local authorities and emergency contacts.");
              }}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black transition-all duration-300 border-2 ${
                sosActive 
                ? 'bg-red-600 border-red-600 text-white scale-110 animate-pulse' 
                : 'bg-white border-red-500 text-red-600 hover:bg-red-50 shadow-sm'
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${sosActive ? 'fill-white' : 'fill-red-600'}`} />
              SOS
            </button>

            {/* Monsoon Mode Toggle */}
            <button 
              onClick={() => setMonsoonMode(!monsoonMode)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-500 border ${
                monsoonMode 
                ? 'bg-blue-100 border-blue-300 text-blue-800 shadow-sm' 
                : 'bg-gray-100 border-gray-200 text-gray-500 hover:bg-gray-200'
              }`}
            >
              <CloudRain className={`w-3.5 h-3.5 ${monsoonMode ? 'animate-bounce' : ''}`} />
              <span className="hidden sm:inline">MONSOON MODE</span>
              <div className={`w-6 h-3 rounded-full relative transition-colors ${monsoonMode ? 'bg-blue-600' : 'bg-gray-300'}`}>
                <div className={`absolute top-0.5 w-2 h-2 rounded-full bg-white transition-all ${monsoonMode ? 'left-3.5' : 'left-0.5'}`} />
              </div>
            </button>

            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search city (e.g. Kochi, TVM)" 
                className="pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 transition-all w-48 lg:w-64"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-1 bg-gray-200 p-1 rounded-xl w-fit">
            <button 
              onClick={() => setActiveTab('home')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'home' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('route')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'route' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Route Planner
            </button>
            <button 
              onClick={() => setActiveTab('nearby')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'nearby' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Nearby Services
            </button>
          </div>
          
          {activeTab !== 'home' && (
            <button 
              onClick={fetchInsights}
              disabled={loading}
              className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-blue-600 transition-colors bg-white px-3 py-2 rounded-xl border border-gray-100 shadow-sm disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              REFRESH DATA
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'home' ? (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              {/* Hero Section with Live Status */}
              <div className="relative h-[500px] rounded-[3rem] overflow-hidden group shadow-2xl">
                <img 
                  src={monsoonMode 
                    ? "https://picsum.photos/seed/kerala-rain-hero/1920/1080" 
                    : "https://picsum.photos/seed/kerala-sunny-hero/1920/1080"} 
                  alt="Kerala Mobility" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute inset-0 transition-colors duration-500 ${monsoonMode ? 'bg-blue-900/60' : 'bg-black/40'}`} />
                
                <div className="absolute inset-0 p-12 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
                        KERALA <br />
                        <span className={monsoonMode ? 'text-blue-300' : 'text-blue-400'}>SMART</span> MOBILITY
                      </h1>
                      <p className="text-xl text-blue-100 max-w-md font-medium">
                        AI-powered transit intelligence for the God's Own Country.
                      </p>
                    </div>
                    
                    {/* Live Status Widget */}
                    <div className="hidden lg:block bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-white w-64">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Live Status</span>
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <CloudRain className="w-5 h-5 text-blue-300" />
                          <div>
                            <p className="text-xs font-bold">{location}</p>
                            <p className="text-[10px] opacity-70">{monsoonMode ? 'Heavy Rain' : 'Partly Cloudy'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Activity className="w-5 h-5 text-green-300" />
                          <div>
                            <p className="text-xs font-bold">Traffic Flow</p>
                            <p className="text-[10px] opacity-70">Moderate (65%)</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Bus className="w-5 h-5 text-yellow-300" />
                          <div>
                            <p className="text-xs font-bold">Public Transit</p>
                            <p className="text-[10px] opacity-70">Metro: On Time</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row gap-4">
                    <button 
                      onClick={() => setActiveTab('dashboard')}
                      className="px-8 py-4 bg-white text-blue-900 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl shadow-black/20"
                    >
                      Explore Dashboard
                    </button>
                    <button 
                      onClick={() => setActiveTab('route')}
                      className="px-8 py-4 bg-blue-600/30 backdrop-blur-md text-white border border-white/30 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
                    >
                      Plan a Journey
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Templates Section */}
              <div className="space-y-8">
                <div className="flex items-end justify-between">
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight">Live Templates</h2>
                    <p className="text-gray-500">Quick-start your journey with pre-configured AI scenarios.</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                    <div className="w-2 h-2 rounded-full bg-gray-200" />
                    <div className="w-2 h-2 rounded-full bg-gray-200" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {TRAVEL_TEMPLATES.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => {
                        setSelectedTemplate(template.id);
                        if (template.id === 'food') {
                          setFindFood(true);
                          setFindFuel(false); setFindEV(false); setFindTourist(false);
                          setActiveTab('nearby');
                          fetchInsights();
                        } else if (template.id === 'sightseeing') {
                          setFindTourist(true);
                          setFindFuel(false); setFindEV(false); setFindFood(false);
                          setActiveTab('nearby');
                          fetchInsights();
                        } else {
                          setActiveTab('route');
                          if (template.id === 'emergency') setSosActive(true);
                          if (template.id === 'commute') setPedestrianSafety(true);
                        }
                      }}
                      className="group relative p-8 rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left overflow-hidden"
                    >
                      <div className={`absolute top-0 right-0 w-32 h-32 ${template.color} opacity-5 rounded-bl-[5rem] transition-transform group-hover:scale-110`} />
                      <div className={`${template.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-${template.color.split('-')[1]}-200`}>
                        <template.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{template.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{template.desc}</p>
                      <div className="mt-6 flex items-center gap-2 text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        START TEMPLATE <ChevronRight className="w-3 h-3" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Feed / Updates */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-gray-900 rounded-[3rem] p-10 text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Activity className="w-64 h-64" />
                  </div>
                  <div className="relative z-10 space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="px-3 py-1 bg-blue-500 rounded-full text-[10px] font-black tracking-widest uppercase">Live Feed</div>
                      <p className="text-sm text-blue-300 font-medium">Updates from across Kerala</p>
                    </div>
                    <div className="space-y-6">
                      <div className="flex gap-6 items-start">
                        <div className="text-2xl font-black text-blue-500">01</div>
                        <div className="space-y-2">
                          <h4 className="text-xl font-bold">Kochi Metro Expansion</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">Phase 2 construction updates: Traffic diversions active near Kakkanad. Expect 15 min delays during peak hours.</p>
                        </div>
                      </div>
                      <div className="w-full h-px bg-white/10" />
                      <div className="flex gap-6 items-start">
                        <div className="text-2xl font-black text-blue-500">02</div>
                        <div className="space-y-2">
                          <h4 className="text-xl font-bold">KSRTC Swift Services</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">New electric bus routes launched between TVM and Ernakulam. Check the dashboard for real-time tracking.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-600 rounded-[3rem] p-10 text-white flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-3xl font-bold leading-tight">Ready for the Monsoon?</h3>
                    <p className="text-blue-100 text-sm">Our AI automatically detects heavy rainfall and suggests boat services when roads are flooded.</p>
                  </div>
                  <button 
                    onClick={() => setMonsoonMode(!monsoonMode)}
                    className="mt-8 w-full py-4 bg-white text-blue-600 rounded-2xl font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                  >
                    <CloudRain className="w-5 h-5" />
                    {monsoonMode ? 'Disable Monsoon Mode' : 'Enable Monsoon Mode'}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'dashboard' ? (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Left Column: Stats & Chart */}
              <div className="lg:col-span-2 space-y-6">
                {/* Real-time Traffic Chart */}
                <div className={`p-6 rounded-3xl shadow-sm border transition-all duration-500 ${monsoonMode ? 'bg-white/80 backdrop-blur-md border-blue-200' : 'bg-white border-gray-100'}`}>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-lg font-semibold flex items-center gap-2">
                        Traffic Congestion Index
                        {monsoonMode && <Waves className="w-4 h-4 text-blue-600 animate-pulse" />}
                      </h2>
                      <p className="text-sm text-gray-500">Real-time prediction for {location}</p>
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${monsoonMode ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
                      <Activity className={`w-3 h-3 ${loading ? 'animate-pulse' : ''}`} />
                      {monsoonMode ? 'MONSOON FLOW' : 'PEAK FLOW'}
                    </div>
                  </div>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MOCK_TRAFFIC_DATA}>
                        <defs>
                          <linearGradient id="colorCongestion" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={monsoonMode ? "#1e40af" : "#2563eb"} stopOpacity={0.1}/>
                            <stop offset="95%" stopColor={monsoonMode ? "#1e40af" : "#2563eb"} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area type="monotone" dataKey="congestion" stroke={monsoonMode ? "#1e40af" : "#2563eb"} strokeWidth={3} fillOpacity={1} fill="url(#colorCongestion)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Insights Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className={`p-6 rounded-3xl shadow-sm border transition-all duration-500 ${monsoonMode ? 'bg-blue-50 border-blue-100' : 'bg-white border-gray-100'}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-orange-100 p-2 rounded-xl">
                        <TrendingUp className="text-orange-600 w-5 h-5" />
                      </div>
                      <h3 className="font-semibold">Traffic Prediction</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {loading ? "Analyzing patterns..." : insights?.trafficPrediction || "Enter a location to see predictions."}
                    </p>
                  </div>

                  <div className={`p-6 rounded-3xl shadow-sm border transition-all duration-500 ${monsoonMode ? 'bg-blue-50 border-blue-100' : 'bg-white border-gray-100'}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-green-100 p-2 rounded-xl">
                        <Bus className="text-green-600 w-5 h-5" />
                      </div>
                      <h3 className="font-semibold">Public Transport</h3>
                    </div>
                    <ul className="space-y-3">
                      {loading ? (
                        <li className="text-gray-400 text-sm italic">Fetching transport tips...</li>
                      ) : (
                        insights?.publicTransportTips.map((tip, i) => (
                          <li key={i} className="flex gap-2 text-sm text-gray-600">
                            <ChevronRight className="w-4 h-4 text-green-500 shrink-0" />
                            {tip}
                          </li>
                        ))
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column: Alerts & Quick Actions */}
              <div className="space-y-6">
                <div className={`p-6 rounded-3xl shadow-sm border transition-all duration-500 ${monsoonMode ? 'bg-white/80 backdrop-blur-md border-blue-200' : 'bg-white border-gray-100'}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-xl ${monsoonMode ? 'bg-blue-100' : 'bg-red-100'}`}>
                      {monsoonMode ? <CloudRain className="text-blue-600 w-5 h-5" /> : <ShieldAlert className="text-red-600 w-5 h-5" />}
                    </div>
                    <h3 className="font-semibold">{monsoonMode ? 'Monsoon Alerts' : 'Safety Alerts'}</h3>
                  </div>
                  <div className="space-y-4">
                    {loading ? (
                      <div className="animate-pulse space-y-2">
                        <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                      </div>
                    ) : (
                      insights?.safetyAlerts.map((alert, i) => (
                        <div key={i} className={`flex gap-3 p-3 rounded-2xl border transition-colors ${monsoonMode ? 'bg-blue-50 border-blue-100' : 'bg-red-50 border-red-100'}`}>
                          <AlertTriangle className={`w-5 h-5 shrink-0 ${monsoonMode ? 'text-blue-500' : 'text-red-500'}`} />
                          <p className={`text-xs font-medium ${monsoonMode ? 'text-blue-800' : 'text-red-800'}`}>{alert}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className={`p-6 rounded-3xl shadow-lg text-white transition-all duration-500 ${monsoonMode ? 'bg-blue-900 shadow-blue-200' : 'bg-blue-600'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <h3 className="font-bold">Smart Route</h3>
                  </div>
                  <p className="text-blue-100 text-sm mb-4">
                    {monsoonMode 
                      ? "Monsoon-ready paths avoiding waterlogged zones in Kochi/TVM." 
                      : "Plan your journey with AI-optimized paths considering Kochi Metro and KSRTC."}
                  </p>
                  <div className="space-y-3">
                    <input 
                      type="text" 
                      placeholder="Where to?" 
                      className={`w-full px-4 py-2 rounded-xl border-none text-white placeholder:text-blue-200 focus:ring-2 focus:ring-white outline-none text-sm transition-colors ${monsoonMode ? 'bg-blue-800' : 'bg-blue-500'}`}
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                    
                    <div className="space-y-2 py-1">
                      <div className="flex items-center justify-between px-1">
                        <label htmlFor="avoid-tolls" className="text-[10px] font-bold text-blue-200 cursor-pointer select-none uppercase tracking-wider">
                          Avoid Tolls
                        </label>
                        <button 
                          id="avoid-tolls"
                          onClick={() => setAvoidTolls(!avoidTolls)}
                          className={`w-8 h-4 rounded-full transition-colors relative ${avoidTolls ? 'bg-white' : 'bg-blue-400/50'}`}
                        >
                          <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all ${avoidTolls ? 'left-4.5 bg-blue-600' : 'left-0.5 bg-white'}`} />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between px-1">
                        <label htmlFor="avoid-floods" className="text-[10px] font-bold text-blue-200 cursor-pointer select-none uppercase tracking-wider">
                          Avoid Floods
                        </label>
                        <button 
                          id="avoid-floods"
                          onClick={() => setAvoidFloods(!avoidFloods)}
                          className={`w-8 h-4 rounded-full transition-colors relative ${avoidFloods || monsoonMode ? 'bg-white' : 'bg-blue-400/50'}`}
                          disabled={monsoonMode}
                        >
                          <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all ${avoidFloods || monsoonMode ? 'left-4.5 bg-blue-600' : 'left-0.5 bg-white'}`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between px-1">
                        <label htmlFor="women-safety" className="text-[10px] font-bold text-blue-200 cursor-pointer select-none uppercase tracking-wider">
                          Women Safety
                        </label>
                        <button 
                          id="women-safety"
                          onClick={() => setWomenSafetyMode(!womenSafetyMode)}
                          className={`w-8 h-4 rounded-full transition-colors relative ${womenSafetyMode ? 'bg-white' : 'bg-blue-400/50'}`}
                        >
                          <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all ${womenSafetyMode ? 'left-4.5 bg-blue-600' : 'left-0.5 bg-white'}`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between px-1">
                        <label htmlFor="pedestrian-safety" className="text-[10px] font-bold text-blue-200 cursor-pointer select-none uppercase tracking-wider">
                          Pedestrian Safety
                        </label>
                        <button 
                          id="pedestrian-safety"
                          onClick={() => setPedestrianSafety(!pedestrianSafety)}
                          className={`w-8 h-4 rounded-full transition-colors relative ${pedestrianSafety ? 'bg-white' : 'bg-blue-400/50'}`}
                        >
                          <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all ${pedestrianSafety ? 'left-4.5 bg-blue-600' : 'left-0.5 bg-white'}`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between px-1">
                        <label htmlFor="find-fuel" className="text-[10px] font-bold text-blue-200 cursor-pointer select-none uppercase tracking-wider">
                          Petrol Stations
                        </label>
                        <button 
                          id="find-fuel"
                          onClick={() => setFindFuel(!findFuel)}
                          className={`w-8 h-4 rounded-full transition-colors relative ${findFuel ? 'bg-white' : 'bg-blue-400/50'}`}
                        >
                          <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all ${findFuel ? 'left-4.5 bg-blue-600' : 'left-0.5 bg-white'}`} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between px-1">
                        <label htmlFor="find-ev" className="text-[10px] font-bold text-blue-200 cursor-pointer select-none uppercase tracking-wider">
                          EV Charging
                        </label>
                        <button 
                          id="find-ev"
                          onClick={() => setFindEV(!findEV)}
                          className={`w-8 h-4 rounded-full transition-colors relative ${findEV ? 'bg-white' : 'bg-blue-400/50'}`}
                        >
                          <div className={`absolute top-0.5 w-3 h-3 rounded-full transition-all ${findEV ? 'left-4.5 bg-blue-600' : 'left-0.5 bg-white'}`} />
                        </button>
                      </div>
                    </div>

                    <button 
                      onClick={handleRoutePlan}
                      disabled={loading || !destination}
                      className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all disabled:opacity-50 ${monsoonMode ? 'bg-blue-100 text-blue-900 hover:bg-white' : 'bg-white text-blue-600 hover:bg-blue-50'}`}
                    >
                      {loading ? "Planning..." : "Plan Smart Route"}
                    </button>
                  </div>
                </div>

                {/* Nearby Services Card */}
                <div className={`p-6 rounded-3xl shadow-sm border transition-all duration-500 ${monsoonMode ? 'bg-white/80 backdrop-blur-md border-blue-200' : 'bg-white border-gray-100'}`}>
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    Nearby Services
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => {
                        setFindFuel(!findFuel);
                        setFindEV(false); setFindFood(false); setFindTourist(false);
                        fetchInsights();
                      }}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all ${findFuel ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100'}`}
                    >
                      <Zap className={`w-6 h-6 mb-2 ${findFuel ? 'text-orange-600' : 'text-gray-400'}`} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Petrol</span>
                    </button>
                    <button 
                      onClick={() => {
                        setFindEV(!findEV);
                        setFindFuel(false); setFindFood(false); setFindTourist(false);
                        fetchInsights();
                      }}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all ${findEV ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100'}`}
                    >
                      <Zap className={`w-6 h-6 mb-2 ${findEV ? 'text-green-600' : 'text-gray-400'}`} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">EV Charge</span>
                    </button>
                    <button 
                      onClick={() => {
                        setFindFood(!findFood);
                        setFindFuel(false); setFindEV(false); setFindTourist(false);
                        fetchInsights();
                      }}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all ${findFood ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100'}`}
                    >
                      <Utensils className={`w-6 h-6 mb-2 ${findFood ? 'text-yellow-600' : 'text-gray-400'}`} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Food Spots</span>
                    </button>
                    <button 
                      onClick={() => {
                        setFindTourist(!findTourist);
                        setFindFuel(false); setFindEV(false); setFindFood(false);
                        fetchInsights();
                      }}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all ${findTourist ? 'bg-purple-50 border-purple-200 text-purple-700' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100'}`}
                    >
                      <Palmtree className={`w-6 h-6 mb-2 ${findTourist ? 'text-purple-600' : 'text-gray-400'}`} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Tourism</span>
                    </button>
                  </div>
                  {(findFuel || findEV || findFood || findTourist) && (
                    <div className="mt-4 space-y-3">
                      <div className="p-3 rounded-xl bg-blue-50 border border-blue-100">
                        <p className="text-[10px] text-blue-600 font-bold uppercase mb-2">AI Recommendations</p>
                        <p className="text-xs text-blue-800 leading-relaxed">
                          {loading ? "Searching..." : `Showing nearby ${findFuel ? 'Petrol Stations' : ''} ${findEV ? 'EV Hubs' : ''} ${findFood ? 'Restaurants' : ''} ${findTourist ? 'Attractions' : ''} in ${location}.`}
                        </p>
                      </div>
                      <button 
                        onClick={() => setActiveTab('nearby')}
                        className="w-full py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-all shadow-md flex items-center justify-center gap-2"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        View Detailed Map
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'nearby' ? (
            <motion.div 
              key="nearby"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className={`p-8 rounded-[3rem] shadow-xl border transition-all duration-500 ${monsoonMode ? 'bg-white/90 backdrop-blur-lg border-blue-200' : 'bg-white border-gray-100'}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl transition-colors ${monsoonMode ? 'bg-blue-800' : 'bg-blue-100'}`}>
                      <MapPin className={`${monsoonMode ? 'text-white' : 'text-blue-600'} w-6 h-6`} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">Nearby Services</h2>
                      <p className="text-gray-500">Finding petrol stations and EV hubs in {location}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => { setFindFuel(true); setFindEV(false); setFindFood(false); setFindTourist(false); fetchInsights(); }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${findFuel && !findEV && !findFood && !findTourist ? 'bg-orange-600 text-white border-orange-600 shadow-lg' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}
                    >
                      Petrol
                    </button>
                    <button 
                      onClick={() => { setFindEV(true); setFindFuel(false); setFindFood(false); setFindTourist(false); fetchInsights(); }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${findEV && !findFuel && !findFood && !findTourist ? 'bg-green-600 text-white border-green-600 shadow-lg' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}
                    >
                      EV Charging
                    </button>
                    <button 
                      onClick={() => { setFindFood(true); setFindFuel(false); setFindEV(false); setFindTourist(false); fetchInsights(); }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${findFood && !findFuel && !findEV && !findTourist ? 'bg-yellow-600 text-white border-yellow-600 shadow-lg' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}
                    >
                      Food
                    </button>
                    <button 
                      onClick={() => { setFindTourist(true); setFindFuel(false); setFindEV(false); setFindFood(false); fetchInsights(); }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${findTourist && !findFuel && !findEV && !findFood ? 'bg-purple-600 text-white border-purple-600 shadow-lg' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}
                    >
                      Tourism
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    {/* Google Map Embed for Search */}
                    <div className="w-full h-[500px] rounded-[2rem] overflow-hidden border border-gray-200 shadow-inner bg-gray-100">
                      <iframe
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://www.google.com/maps/embed/v1/search?key=${process.env.GOOGLE_MAPS_API_KEY || ''}&q=${encodeURIComponent(`${findEV ? 'EV charging stations' : findFood ? 'popular restaurants' : findTourist ? 'tourist attractions' : 'petrol stations'} in ${location}`)}`}
                        // Fallback
                        {...(!process.env.GOOGLE_MAPS_API_KEY && {
                          src: `https://maps.google.com/maps?q=${encodeURIComponent(`${findEV ? 'EV charging stations' : findFood ? 'popular restaurants' : findTourist ? 'tourist attractions' : 'petrol stations'} in ${location}`)}&output=embed`
                        })}
                      ></iframe>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <Info className="w-4 h-4 text-blue-600" />
                      AI Recommendations
                    </h3>
                    {loading ? (
                      <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="animate-pulse flex gap-4 p-4 rounded-2xl bg-gray-50">
                            <div className="w-10 h-10 bg-gray-200 rounded-xl" />
                            <div className="flex-1 space-y-2">
                              <div className="h-4 bg-gray-200 rounded w-3/4" />
                              <div className="h-3 bg-gray-200 rounded w-1/2" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : insights?.nearbyServices && insights.nearbyServices.length > 0 ? (
                      <div className="space-y-4">
                        {insights.nearbyServices.map((service, i) => (
                          <div key={i} className={`p-4 rounded-2xl border transition-all hover:shadow-md ${
                            service.type === 'ev' ? 'bg-green-50 border-green-100' : 
                            service.type === 'food' ? 'bg-yellow-50 border-yellow-100' :
                            service.type === 'tourist' ? 'bg-purple-50 border-purple-100' :
                            'bg-orange-50 border-orange-100'
                          }`}>
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-bold text-sm">{service.name}</h4>
                              {service.rating && (
                                <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded-full shadow-sm">⭐ {service.rating}</span>
                              )}
                            </div>
                            <p className="text-xs text-gray-600 mb-2">{service.address}</p>
                            {service.description && (
                              <p className="text-[10px] text-gray-500 italic mb-3 leading-tight">{service.description}</p>
                            )}
                            <div className="flex items-center justify-between">
                              <span className={`text-[10px] font-black uppercase tracking-tighter px-2 py-0.5 rounded-md ${
                                service.type === 'ev' ? 'bg-green-600 text-white' : 
                                service.type === 'food' ? 'bg-yellow-600 text-white' :
                                service.type === 'tourist' ? 'bg-purple-600 text-white' :
                                'bg-orange-600 text-white'
                              }`}>
                                {service.type === 'ev' ? 'EV Hub' : service.type === 'food' ? 'Food' : service.type === 'tourist' ? 'Sight' : 'Fuel'}
                              </span>
                              <a 
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(service.name + ' ' + service.address)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] font-bold text-blue-600 hover:underline"
                              >
                                Directions
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 p-6 rounded-2xl border border-dashed border-gray-200">
                        <p className="text-gray-400 text-sm">No specific recommendations found for this area yet. Try refreshing or selecting a different service.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="route"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-3xl mx-auto"
            >
              <div className={`p-8 rounded-[2rem] shadow-xl border transition-all duration-500 ${monsoonMode ? 'bg-white/90 backdrop-blur-lg border-blue-200' : 'bg-white border-gray-100'}`}>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl transition-colors ${monsoonMode ? 'bg-blue-800' : 'bg-blue-100'}`}>
                      <Navigation className={`${monsoonMode ? 'text-white' : 'text-blue-600'} w-6 h-6`} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">Smart Route Plan</h2>
                      <p className="text-gray-500">{location} → {destination || '...'}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('dashboard')}
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    Back to Dashboard
                  </button>
                </div>

                {loading ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <div className={`w-12 h-12 border-4 rounded-full animate-spin ${monsoonMode ? 'border-blue-800 border-t-transparent' : 'border-blue-600 border-t-transparent'}`}></div>
                    <p className="text-gray-500 font-medium">Gemini is calculating the best route...</p>
                  </div>
                ) : routePlan ? (
                  <div className="space-y-8">
                    {/* Google Map Embed */}
                    <div className="w-full h-[400px] rounded-[2rem] overflow-hidden border border-gray-200 shadow-inner bg-gray-100">
                      <iframe
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://www.google.com/maps/embed/v1/directions?key=${process.env.GOOGLE_MAPS_API_KEY || ''}&origin=${encodeURIComponent(location)}&destination=${encodeURIComponent(destination)}&mode=driving`}
                        // Fallback if no key is provided (using standard search embed which is more permissive)
                        {...(!process.env.GOOGLE_MAPS_API_KEY && {
                          src: `https://maps.google.com/maps?q=${encodeURIComponent(location)}+to+${encodeURIComponent(destination)}&output=embed`
                        })}
                      ></iframe>
                    </div>

                    <div className="prose prose-blue max-w-none">
                    <div className={`p-6 rounded-2xl border transition-colors ${monsoonMode ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}>
                      <div className="text-gray-700 leading-relaxed">
                        <ReactMarkdown>
                          {routePlan.routeDetails}
                        </ReactMarkdown>
                      </div>
                    </div>
                    <div className="mt-8 flex gap-4">
                      <div className={`flex-1 p-4 rounded-2xl border flex items-center gap-3 transition-colors ${monsoonMode ? 'bg-blue-100 border-blue-200' : 'bg-blue-50 border-blue-100'}`}>
                        <Clock className="text-blue-600 w-5 h-5" />
                        <div>
                          <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">Estimated Time</p>
                          <p className="text-lg font-bold text-blue-900">{routePlan.estimatedTime}</p>
                        </div>
                      </div>
                      <div className={`flex-1 p-4 rounded-2xl border flex items-center gap-3 transition-colors ${monsoonMode ? 'bg-green-100 border-green-200' : 'bg-green-50 border-green-100'}`}>
                        <Bus className="text-green-600 w-5 h-5" />
                        <div>
                          <p className="text-xs text-green-600 font-bold uppercase tracking-wider">Mode</p>
                          <p className="text-lg font-bold text-green-900">{routePlan.primaryMode}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <a 
                        href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(location)}&destination=${encodeURIComponent(destination)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-all shadow-lg"
                      >
                        <MapPin className="w-5 h-5" />
                        Open in Google Maps App
                      </a>
                    </div>
                  </div>
                </div>
                ) : (
                  <div className="text-center py-20">
                    <p className="text-gray-400">Enter a destination in the dashboard to generate a route plan.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 py-12 border-t border-gray-200 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Navigation className="text-blue-600 w-5 h-5" />
            <span className="font-bold">Kerala Mobility AI</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Google Maps Platform</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Gemini AI</a>
          </div>
          <p className="text-xs text-gray-400">© 2026 Smart Mobility Kerala. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
