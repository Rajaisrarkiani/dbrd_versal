
import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { Fighter, Fight, ViewType } from './types';
//import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import FighterList from './components/FighterList';
import FightHistory from './components/FightHistory';
import Analytics from './components/Analytics';
import FighterDetails from './components/FighterDetails';
import FightModal from './components/FightModal';
import { Search, ShieldAlert, Sun, Moon, Database, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('overview');
  const [fighters, setFighters] = useState<Fighter[]>([]);
  const [fights, setFights] = useState<Fight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFighter, setSelectedFighter] = useState<Fighter | null>(null);
  const [selectedFight, setSelectedFight] = useState<Fight | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetching larger chunks for "Full Data" feel
      const { data: fightersData, error: fightersError } = await supabase
        .from('fighters')
        .select('*')
        .order('name');
      
      const { data: fightsData, error: fightsError } = await supabase
        .from('fights')
        .select('*')
        .order('date', { ascending: false });

      if (fightersError) throw new Error(fightersError.message);
      if (fightsError) throw new Error(fightsError.message);
      
      setFighters(fightersData || []);
      setFights(fightsData || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)]">
          <div className="w-16 h-16 border-4 border-[#d20a0a] border-t-transparent rounded-full animate-spin"></div>
          <p className={`mt-6 font-oswald uppercase tracking-widest animate-pulse ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Establishing Octagon Link...</p>
        </div>
      );
    }

    if (error || (fighters.length === 0 && !loading)) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] p-6">
          <div className={`${isDarkMode ? 'bg-[#111] border-[#222]' : 'bg-white border-gray-200 shadow-xl'} border rounded-3xl p-10 text-center max-w-2xl w-full`}>
            <ShieldAlert className="w-16 h-16 text-[#d20a0a] mx-auto mb-6" />
            <h2 className="text-3xl font-oswald font-black uppercase mb-4 tracking-tighter">Database Synchronization Error</h2>
            <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-8`}>
              We detected tables but could not retrieve data. Please ensure Row Level Security (RLS) policies are active.
            </p>
            <div className="bg-black p-4 rounded-lg text-left mb-6 overflow-x-auto border border-[#333]">
              <pre className="text-green-500 font-mono text-xs">
                {`CREATE POLICY "Read" ON fighters FOR SELECT USING (true);\nCREATE POLICY "Read" ON fights FOR SELECT USING (true);`}
              </pre>
            </div>
            <button onClick={fetchData} className="bg-[#d20a0a] px-8 py-3 rounded-xl font-oswald font-bold tracking-widest text-white hover:scale-105 transition-all shadow-lg shadow-red-900/30">
              RETRY CONNECTION
            </button>
          </div>
        </div>
      );
    }

    switch (activeView) {
      case 'overview': return <Overview fighters={fighters} fights={fights} onFighterClick={setSelectedFighter} isDarkMode={isDarkMode} />;
      case 'fighters': return <FighterList fighters={fighters} searchQuery={searchQuery} onFighterClick={setSelectedFighter} isDarkMode={isDarkMode} />;
      case 'fights': return <FightHistory fights={fights} onFightClick={setSelectedFight} isDarkMode={isDarkMode} />;
      case 'analytics': return <Analytics fighters={fighters} fights={fights} isDarkMode={isDarkMode} />;
      default: return <Overview fighters={fighters} fights={fights} onFighterClick={setSelectedFighter} isDarkMode={isDarkMode} />;
    }
  };

  return (
    <div className={`flex min-h-screen ${isDarkMode ? 'bg-[#0a0a0a] text-white' : 'bg-gray-50 text-black'} transition-colors duration-300 font-sans`}>
      <Sidebar activeView={activeView} setActiveView={setActiveView} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

      <div className="flex-1 ml-64 p-8 overflow-y-auto">
        <header className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 mb-10">
          <div>
            <h1 className="text-5xl font-black font-oswald italic uppercase tracking-tighter leading-none mb-2">
              <span className="text-[#d20a0a]">UFC</span> OCTAGON <span className={`${isDarkMode ? 'text-white' : 'text-black'}`}>INTELLIGENCE</span>
            </h1>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
              <p className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                LIVE DATA: {fighters.length.toLocaleString()} ATHLETES • {fights.length.toLocaleString()} BOUTS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[#d20a0a] transition-colors" />
              <input 
                type="text" 
                placeholder="SEARCH ATHLETE DATABASE..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`${isDarkMode ? 'bg-[#111] border-[#222] text-white' : 'bg-white border-gray-200 text-black'} border rounded-2xl py-4 pl-12 pr-6 w-full lg:w-[400px] text-sm focus:outline-none focus:ring-2 focus:ring-[#d20a0a]/20 focus:border-[#d20a0a] font-oswald tracking-wide shadow-sm transition-all`}
              />
            </div>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)} 
              className={`p-4 rounded-2xl border transition-all ${isDarkMode ? 'bg-[#111] border-[#222] hover:bg-[#1a1a1a] text-[#d20a0a]' : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-600'}`}
            >
              {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
          </div>
        </header>

        {renderContent()}
      </div>

      {selectedFighter && <FighterDetails fighter={selectedFighter} onClose={() => setSelectedFighter(null)} isDarkMode={isDarkMode} />}
      {selectedFight && <FightModal fight={selectedFight} onClose={() => setSelectedFight(null)} isDarkMode={isDarkMode} fighters={fighters} />}
    </div>
  );
};

export default App;
