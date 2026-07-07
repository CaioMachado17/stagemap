/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Marker/status colors used across the app (map pins, badges, filters).
        // Defining them once here means every component references the same
        // semantic name instead of hardcoding hex values.
        status: {
          staged: '#22c55e',     // green
          scheduled: '#3b82f6',  // blue
          dueSoon: '#f97316',    // orange
          overdue: '#ef4444',    // red
          completed: '#9ca3af',  // grey
        },
      },
    },
  },
  plugins: [],
};
