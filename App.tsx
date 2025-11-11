
import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TransactionAnalyzer from './components/TransactionAnalyzer';

const App: React.FC = () => {
  return (
    <div className="flex h-screen bg-background font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-4 md:p-8">
          <div className="container mx-auto max-w-7xl grid gap-8">
            <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
            <Dashboard />
            <h2 className="text-3xl font-bold text-text-primary mt-8 border-t border-slate-700 pt-8">
              Live Transaction Analysis
            </h2>
            <TransactionAnalyzer />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
