
import React from 'react';

const UserIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const Header: React.FC = () => {
    return (
        <header className="bg-surface shadow-md p-4 flex justify-between items-center border-b border-surface-light">
            <div>
                {/* Search bar can be added here */}
            </div>
            <div className="flex items-center space-x-4">
                <span className="text-text-secondary text-sm">Welcome, Analyst</span>
                <div className="p-2 rounded-full bg-surface-light text-text-primary">
                    <UserIcon />
                </div>
            </div>
        </header>
    );
};

export default Header;
