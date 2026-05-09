import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer 
} from 'recharts';
import { StitchDB } from '../utils/stitchDb';
import { exportDashboardToPDF } from '../utils/pdfExport';

const Dashboard = () => {
  const [stats, setStats] = useState([]);
  const [latestStats, setLatestStats] = useState(null);
  const [pilotInfo, setPilotInfo] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const timelineData = await StitchDB.getBotStatsTimeline();
      const latestData = await StitchDB.getLatestBotStats();
      const onboardingData = await StitchDB.getOnboardingData();
      
      setStats(timelineData);
      setLatestStats(latestData);
      
      if (onboardingData && onboardingData.length > 0) {
        setPilotInfo(onboardingData[onboardingData.length - 1]);
      } else {
        // Fallback mock pilot data if no onboarding completed
        setPilotInfo({ pilotName: 'Unknown', botName: 'Ghost', chassisType: 'Classified' });
      }
    };
    fetchData();
  }, []);

  const handleExport = async () => {
    setIsExporting(true);
    await exportDashboardToPDF('progress-report', `Report_${pilotInfo?.botName || 'Bot'}.pdf`);
    setIsExporting(false);
  };

  // Transform data for Radar Chart
  const radarData = latestStats ? [
    { subject: 'Speed', A: latestStats.speed, fullMark: 100 },
    { subject: 'Power', A: latestStats.power, fullMark: 100 },
    { subject: 'Defense', A: latestStats.defense, fullMark: 100 },
    { subject: 'Agility', A: latestStats.agility, fullMark: 100 },
    { subject: 'Win Rate', A: latestStats.winRate, fullMark: 100 },
  ] : [];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/80 border border-cyan-500/50 p-3 rounded shadow-[0_0_10px_rgba(0,255,255,0.2)]">
          <p className="text-cyan-400 font-mono mb-1">{`Date: ${label}`}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm font-mono text-gray-300">
              {`${entry.name}: ${entry.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto p-4"
    >
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase tracking-widest">
          Individual Progress Report
        </h1>
        <button 
          onClick={handleExport}
          disabled={isExporting}
          className="flex items-center space-x-2 bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/50 text-blue-400 font-mono py-2 px-4 rounded transition-all disabled:opacity-50"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>{isExporting ? 'Generating PDF...' : 'Export to PDF'}</span>
        </button>
      </div>

      {/* The container that will be exported to PDF */}
      <div id="progress-report" className="space-y-6 p-6 rounded-2xl bg-[#050510] border border-cyan-900/30">
        
        {/* Header / Pilot Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-cyan-500/20 pb-6">
          <div className="bg-black/40 p-4 rounded-lg border border-cyan-500/10">
            <p className="text-xs text-cyan-500/70 font-mono uppercase tracking-wider mb-1">Pilot Callsign</p>
            <p className="text-xl font-bold text-cyan-100">{pilotInfo?.pilotName || '---'}</p>
          </div>
          <div className="bg-black/40 p-4 rounded-lg border border-cyan-500/10">
            <p className="text-xs text-cyan-500/70 font-mono uppercase tracking-wider mb-1">Bot Designation</p>
            <p className="text-xl font-bold text-cyan-100">{pilotInfo?.botName || '---'}</p>
          </div>
          <div className="bg-black/40 p-4 rounded-lg border border-cyan-500/10">
            <p className="text-xs text-cyan-500/70 font-mono uppercase tracking-wider mb-1">Chassis Class</p>
            <p className="text-xl font-bold text-cyan-100">{pilotInfo?.chassisType || '---'}</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
          
          {/* Radar Chart */}
          <div className="bg-black/40 p-4 rounded-xl border border-cyan-500/10 flex flex-col items-center">
            <h3 className="text-sm font-mono text-cyan-400/80 uppercase tracking-widest mb-4 w-full text-center">Combat Attributes Matrix</h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#0891b2" strokeOpacity={0.3} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#67e8f9', fontSize: 12, fontFamily: 'monospace' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name={pilotInfo?.botName || 'Bot'} dataKey="A" stroke="#06b6d4" strokeWidth={2} fill="#06b6d4" fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Timeline Line Chart */}
          <div className="bg-black/40 p-4 rounded-xl border border-cyan-500/10 flex flex-col items-center">
            <h3 className="text-sm font-mono text-cyan-400/80 uppercase tracking-widest mb-4 w-full text-center">Performance Timeline</h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#0891b2" strokeOpacity={0.1} vertical={false} />
                  <XAxis dataKey="date" stroke="#0891b2" tick={{ fill: '#67e8f9', fontSize: 10 }} />
                  <YAxis stroke="#0891b2" tick={{ fill: '#67e8f9', fontSize: 10 }} domain={[0, 100]} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="winRate" name="Win Rate" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} />
                  <Line type="monotone" dataKey="power" name="Power" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3, fill: '#f59e0b' }} />
                  <Line type="monotone" dataKey="speed" name="Speed" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3, fill: '#3b82f6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
        
        {/* Summary Footer for PDF */}
        <div className="pt-6 mt-6 border-t border-cyan-500/20 text-center">
          <p className="text-xs text-gray-500 font-mono">
            SUMOBOT TACTICAL SYSTEMS • GENERATED {new Date().toISOString().split('T')[0]} • CLASSIFIED DATA
          </p>
        </div>

      </div>
    </motion.div>
  );
};

export default Dashboard;
