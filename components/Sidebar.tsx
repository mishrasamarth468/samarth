
import React from 'react';
import { DashboardIcon, TransactionIcon, AlertIcon, ReportIcon, SettingsIcon } from './icons/SidebarIcons';

const Sidebar: React.FC = () => {
    const navItems = [
        { icon: <DashboardIcon />, name: 'Dashboard', active: true },
        { icon: <TransactionIcon />, name: 'Transactions' },
        { icon: <AlertIcon />, name: 'Alerts' },
        { icon: <ReportIcon />, name: 'Reports' },
        { icon: <SettingsIcon />, name: 'Settings' },
    ];

    return (
        <aside className="w-64 bg-surface flex-shrink-0 p-4 border-r border-surface-light hidden md:flex flex-col">
            <div className="flex items-center space-x-2 mb-10">
                <div className="w-8 h-8 bg-gradient-to-tr from-accent-blue to-primary rounded-lg"></div>
                <h1 className="text-xl font-bold text-text-primary">TradeSecure AI</h1>
            </div>
            <nav className="flex-1">
                <ul>
                    {navItems.map((item, index) => (
                        <li key={index} className="mb-2">
                            <a
                                href="#"
                                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                                    item.active 
                                        ? 'bg-primary text-white shadow-lg' 
                                        : 'text-text-secondary hover:bg-surface-light hover:text-text-primary'
                                }`}
                            >
                                {item.icon}
                                <span className="font-medium">{item.name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="mt-auto p-4 bg-surface-light rounded-lg text-center">
                <p className="text-sm text-text-secondary">Upgrade to Pro for advanced features.</p>
                <button className="mt-3 w-full bg-primary hover:bg-primary-focus text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Upgrade
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
