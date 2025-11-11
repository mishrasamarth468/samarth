
import React from 'react';

const SummaryCard: React.FC<{ title: string; value: string; change: string; changeType: 'increase' | 'decrease' }> = ({ title, value, change, changeType }) => {
    const isIncrease = changeType === 'increase';
    return (
        <div className="bg-surface p-6 rounded-xl border border-surface-light shadow-lg hover:shadow-primary/20 transition-shadow">
            <h3 className="text-text-secondary text-sm font-medium">{title}</h3>
            <p className="text-3xl font-bold text-text-primary mt-2">{value}</p>
            <div className={`mt-2 flex items-center text-sm ${isIncrease ? 'text-accent-green' : 'text-accent-red'}`}>
                {isIncrease ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                )}
                <span>{change} vs last month</span>
            </div>
        </div>
    );
};

const mockAlerts = [
    { id: 'TX-84321', vendor: 'Global Parts Inc.', amount: '$250,130.00', risk: 89, status: 'High' },
    { id: 'TX-84320', vendor: 'Fine Weavers Co.', amount: '$12,400.00', risk: 65, status: 'Medium' },
    { id: 'TX-84319', vendor: 'Bulk Commodities Ltd.', amount: '$750,000.00', risk: 45, status: 'Medium' },
    { id: 'TX-84318', vendor: 'Tech Innovators', amount: '$5,890.50', risk: 21, status: 'Low' },
];

const Dashboard: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <SummaryCard title="Transactions Analyzed" value="12,834" change="+12.5%" changeType="increase" />
                <SummaryCard title="Anomalies Flagged" value="102" change="+3.2%" changeType="increase" />
                <SummaryCard title="Value at Risk" value="$1.2M" change="-1.8%" changeType="decrease" />
                <SummaryCard title="High-Risk Vendors" value="14" change="+2" changeType="increase" />
            </div>

            <div className="bg-surface p-6 rounded-xl border border-surface-light shadow-lg">
                <h3 className="text-xl font-bold text-text-primary mb-4">Recent Alerts</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="text-xs text-text-secondary uppercase bg-surface-light">
                            <tr>
                                <th className="p-3">Transaction ID</th>
                                <th className="p-3">Vendor</th>
                                <th className="p-3">Amount</th>
                                <th className="p-3">Risk Score</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockAlerts.map(alert => (
                                <tr key={alert.id} className="border-b border-surface-light hover:bg-surface-light transition-colors">
                                    <td className="p-3 font-mono text-sm">{alert.id}</td>
                                    <td className="p-3">{alert.vendor}</td>
                                    <td className="p-3">{alert.amount}</td>
                                    <td className="p-3 font-medium">
                                        <span className={`${
                                            alert.risk > 70 ? 'text-accent-red' : alert.risk > 40 ? 'text-accent-yellow' : 'text-accent-green'
                                        }`}>{alert.risk}</span>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                            alert.status === 'High' ? 'bg-accent-red/20 text-accent-red' : 
                                            alert.status === 'Medium' ? 'bg-accent-yellow/20 text-accent-yellow' : 'bg-accent-green/20 text-accent-green'
                                        }`}>{alert.status}</span>
                                    </td>
                                    <td className="p-3">
                                        <button className="text-primary hover:text-primary-focus font-medium">Review</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
