// src/utils/stitchDb.js

/**
 * Mock database utility to simulate interactions with "Stitch tables" (MongoDB App Services).
 * Since the actual connection strings and table structures weren't provided,
 * this utility uses localStorage to mimic database persistence in the browser.
 */

const DB_KEY_ONBOARDING = "sumobot_stitch_onboarding";
const DB_KEY_STATS = "sumobot_stitch_stats";

// Initialize mock database if empty
if (!localStorage.getItem(DB_KEY_ONBOARDING)) {
  localStorage.setItem(DB_KEY_ONBOARDING, JSON.stringify([]));
}
if (!localStorage.getItem(DB_KEY_STATS)) {
  // Pre-fill some mock stats for the charts
  const initialStats = [
    { date: "2026-05-01", speed: 60, power: 50, defense: 70, agility: 80, winRate: 65 },
    { date: "2026-05-03", speed: 65, power: 55, defense: 72, agility: 82, winRate: 68 },
    { date: "2026-05-06", speed: 70, power: 65, defense: 75, agility: 85, winRate: 75 },
    { date: "2026-05-09", speed: 85, power: 80, defense: 85, agility: 90, winRate: 85 },
  ];
  localStorage.setItem(DB_KEY_STATS, JSON.stringify(initialStats));
}

export const StitchDB = {
  // --- ONBOARDING TABLE METHODS ---

  async saveOnboardingData(data) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentData = JSON.parse(localStorage.getItem(DB_KEY_ONBOARDING));
        const newRecord = {
          _id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          ...data,
        };
        currentData.push(newRecord);
        localStorage.setItem(DB_KEY_ONBOARDING, JSON.stringify(currentData));
        resolve({ success: true, insertedId: newRecord._id });
      }, 500); // Simulate network delay
    });
  },

  async getOnboardingData() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = JSON.parse(localStorage.getItem(DB_KEY_ONBOARDING));
        resolve(data);
      }, 300);
    });
  },

  // --- STATS TABLE METHODS (For Dashboard) ---

  async getBotStatsTimeline() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = JSON.parse(localStorage.getItem(DB_KEY_STATS));
        resolve(data);
      }, 400);
    });
  },

  async getLatestBotStats() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = JSON.parse(localStorage.getItem(DB_KEY_STATS));
        resolve(data[data.length - 1]);
      }, 300);
    });
  }
};
