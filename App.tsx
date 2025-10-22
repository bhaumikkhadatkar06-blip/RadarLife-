// FIX: Implemented the main App component to resolve the module and placeholder errors.
import React, { useState, useEffect } from 'react';
import InputFormComponent from './components/InputFormComponent';
import RadarChartComponent from './components/RadarChartComponent';
import HistoryChartComponent from './components/HistoryChartComponent';
import QuoteCard from './components/QuoteCard';
import { fetchMotivationalQuote } from './services/geminiService';
import type { PerformanceData } from './types';
import { INITIAL_PERFORMANCE_DATA, MOCK_HISTORY } from './constants';

type Theme = 'light' | 'dark';

function App() {
  const [performanceData, setPerformanceData] = useState<PerformanceData>(INITIAL_PERFORMANCE_DATA);
  const [historyData, setHistoryData] = useState<PerformanceData[]>(MOCK_HISTORY);
  const [quote, setQuote] = useState<string>('');
  const [isLoadingQuote, setIsLoadingQuote] = useState<boolean>(true);
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    const getQuote = async () => {
      setIsLoadingQuote(true);
      const fetchedQuote = await fetchMotivationalQuote();
      setQuote(fetchedQuote);
      setIsLoadingQuote(false);
    };
    getQuote();
  }, []);

  const handleUpdatePerformanceData = (newData: PerformanceData) => {
    setPerformanceData(newData);
  };

  const handleSave = () => {
    const today = new Date().toISOString().split('T')[0];
    const newEntry = { ...performanceData, date: today };
    
    setHistoryData(prevHistory => {
        const todayIndex = prevHistory.findIndex(d => d.date === today);
        if (todayIndex > -1) {
            const updatedHistory = [...prevHistory];
            updatedHistory[todayIndex] = newEntry;
            return updatedHistory;
        } else {
            return [...prevHistory, newEntry].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        }
    });
  };

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white min-h-screen font-sans p-4 sm:p-8 transition-colors duration-300">
      <main className="max-w-7xl mx-auto space-y-8">
        <header className="relative text-center space-y-2">
           <div className="absolute top-0 right-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              )}
            </button>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Performance Dashboard
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">Track your growth, stay motivated.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className={`aspect-square p-4 rounded-xl border ${theme === 'dark' ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                <RadarChartComponent data={performanceData} theme={theme} />
              </div>
              <div className="h-full flex flex-col justify-center">
                <InputFormComponent
                  performanceData={performanceData}
                  onUpdate={handleUpdatePerformanceData}
                  theme={theme}
                />
              </div>
            </div>
            <div className="h-96">
              <HistoryChartComponent data={historyData} theme={theme} />
            </div>
          </div>
          
          <div className="space-y-8 flex flex-col">
             <QuoteCard quote={quote} isLoading={isLoadingQuote} theme={theme} />
             <button
                onClick={handleSave}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-purple-500/50"
             >
                Save Today's Progress
             </button>
             <div className="flex-grow"></div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;