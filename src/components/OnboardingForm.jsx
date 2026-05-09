import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { StitchDB } from '../utils/stitchDb';

const OnboardingForm = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    pilotName: '',
    botName: '',
    chassisType: 'Lightweight',
    primaryWeapon: 'Wedge',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Send data to mock Stitch table
      await StitchDB.saveOnboardingData(formData);
      setSubmitSuccess(true);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 1500);
    } catch (error) {
      console.error("Error saving data:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto p-8 rounded-2xl bg-black/40 backdrop-blur-md border border-cyan-500/30 shadow-[0_0_30px_rgba(0,255,255,0.1)]"
    >
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-6 uppercase tracking-wider text-center">
        Initialize Pilot Sequence
      </h2>
      
      {submitSuccess ? (
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="text-center py-8"
        >
          <div className="w-16 h-16 mx-auto bg-green-500/20 rounded-full flex items-center justify-center mb-4 border border-green-500/50">
            <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-green-400 font-mono">Uplink established. Data synced to Stitch DB.</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-cyan-400/80 text-sm font-mono mb-2 uppercase">Pilot Callsign</label>
            <input 
              type="text" 
              name="pilotName"
              required
              value={formData.pilotName}
              onChange={handleChange}
              className="w-full bg-black/50 border border-cyan-500/30 rounded-lg px-4 py-3 text-cyan-100 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-mono"
              placeholder="e.g. Maverick"
            />
          </div>
          
          <div>
            <label className="block text-cyan-400/80 text-sm font-mono mb-2 uppercase">Sumobot Designation</label>
            <input 
              type="text" 
              name="botName"
              required
              value={formData.botName}
              onChange={handleChange}
              className="w-full bg-black/50 border border-cyan-500/30 rounded-lg px-4 py-3 text-cyan-100 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-mono"
              placeholder="e.g. Ironclad"
            />
          </div>

          <div>
            <label className="block text-cyan-400/80 text-sm font-mono mb-2 uppercase">Chassis Class</label>
            <select 
              name="chassisType"
              value={formData.chassisType}
              onChange={handleChange}
              className="w-full bg-black/50 border border-cyan-500/30 rounded-lg px-4 py-3 text-cyan-100 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-mono appearance-none"
            >
              <option value="Lightweight">Lightweight (Agile)</option>
              <option value="Middleweight">Middleweight (Balanced)</option>
              <option value="Heavyweight">Heavyweight (Tank)</option>
            </select>
          </div>

          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(0, 255, 255, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-6 bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-4 rounded-lg uppercase tracking-widest transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Transmitting...' : 'Register Protocol'}
          </motion.button>
        </form>
      )}
    </motion.div>
  );
};

export default OnboardingForm;
