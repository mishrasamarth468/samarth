import React, { useState, useEffect } from 'react';
import { analyzeInvoice } from '../services/geminiService';
import type { AnalysisResult, Flag, TransactionDetails } from '../types';

const analysisSteps = [
    "Initializing analysis protocol...",
    "Parsing document text with NLP...",
    "Performing 3-way match against PO & BOL...",
    "Benchmarking prices against market data...",
    "Analyzing vendor behavior patterns...",
    "Running anomaly detection algorithms...",
    "Finalizing risk assessment...",
];

const FlagIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 flex-shrink-0 text-accent-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6H8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
    </svg>
);


const AnalysisResultDisplay: React.FC<{ result: AnalysisResult }> = ({ result }) => {
    const getRiskColor = (score: number) => {
        if (score > 75) return 'text-accent-red';
        if (score > 40) return 'text-accent-yellow';
        return 'text-accent-green';
    };

    return (
        <div className="bg-surface-light p-6 rounded-lg animate-fade-in w-full">
            <style>{`
              @keyframes fade-in {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
              }
              .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
            `}</style>
            <h3 className="text-xl font-bold text-text-primary mb-4">Analysis Complete</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col items-center justify-center bg-surface p-4 rounded-lg">
                    <p className="text-text-secondary text-sm">Risk Score</p>
                    <p className={`text-6xl font-bold ${getRiskColor(result.riskScore)}`}>{result.riskScore}</p>
                </div>
                <div className="md:col-span-2 space-y-4">
                    <div>
                        <p className="text-text-secondary text-sm">Recommendation</p>
                        <p className={`text-lg font-semibold ${getRiskColor(result.riskScore)}`}>{result.recommendation}</p>
                    </div>
                    <div>
                        <p className="text-text-secondary text-sm">Summary</p>
                        <p className="text-text-primary">{result.summary}</p>
                    </div>
                </div>
            </div>

            {result.flags.length > 0 && (
                <div className="mt-6">
                    <h4 className="font-semibold text-text-primary mb-3">Flags Raised</h4>
                    <ul className="space-y-3">
                        {result.flags.map((flag: Flag, index: number) => (
                            <li key={index} className="flex items-start bg-surface p-3 rounded-md">
                                <FlagIcon />
                                <div>
                                    <p className="font-semibold text-accent-yellow text-sm">{flag.type}</p>
                                    <p className="text-text-secondary text-sm">{flag.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};


const TransactionAnalyzer: React.FC = () => {
    const [details, setDetails] = useState<TransactionDetails>({
        vendor: 'Global Parts Inc.',
        itemDescription: '1000x High-Grade Industrial Bearings (SKU: HGB-5001)',
        quantity: '1000',
        pricePerItem: '250.13',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [analysisStep, setAnalysisStep] = useState(0);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Fix: Changed NodeJS.Timeout to number, as setInterval in the browser returns a number.
        let interval: number;
        if (isLoading) {
            interval = setInterval(() => {
                setAnalysisStep(prev => (prev + 1) % analysisSteps.length);
            }, 350);
        }
        return () => clearInterval(interval);
    }, [isLoading]);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setDetails(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setResult(null);
        setError(null);
        setAnalysisStep(0);

        try {
            const analysisResult = await analyzeInvoice(details);
            setResult(analysisResult);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="bg-surface p-6 rounded-xl border border-surface-light shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-xl font-bold text-text-primary">Transaction Details</h3>
                    <div>
                        <label htmlFor="vendor" className="block text-sm font-medium text-text-secondary mb-1">Vendor Name</label>
                        <input type="text" name="vendor" id="vendor" value={details.vendor} onChange={handleInputChange} className="w-full bg-surface-light border border-slate-600 rounded-md p-2 focus:ring-primary focus:border-primary text-text-primary" />
                    </div>
                    <div>
                        <label htmlFor="itemDescription" className="block text-sm font-medium text-text-secondary mb-1">Item Description</label>
                        <textarea name="itemDescription" id="itemDescription" value={details.itemDescription} onChange={handleInputChange} rows={3} className="w-full bg-surface-light border border-slate-600 rounded-md p-2 focus:ring-primary focus:border-primary text-text-primary"></textarea>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="quantity" className="block text-sm font-medium text-text-secondary mb-1">Quantity</label>
                            <input type="number" name="quantity" id="quantity" value={details.quantity} onChange={handleInputChange} className="w-full bg-surface-light border border-slate-600 rounded-md p-2 focus:ring-primary focus:border-primary text-text-primary" />
                        </div>
                        <div>
                            <label htmlFor="pricePerItem" className="block text-sm font-medium text-text-secondary mb-1">Price per Item ($)</label>
                            <input type="number" name="pricePerItem" id="pricePerItem" value={details.pricePerItem} onChange={handleInputChange} className="w-full bg-surface-light border border-slate-600 rounded-md p-2 focus:ring-primary focus:border-primary text-text-primary" />
                        </div>
                    </div>
                    <button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary-focus text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center disabled:bg-slate-500 disabled:cursor-not-allowed">
                        {isLoading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Analyzing...
                            </>
                        ) : 'Analyze Transaction'}
                    </button>
                </form>
            </div>
            <div className="bg-surface p-6 rounded-xl border border-surface-light min-h-[300px] flex items-center justify-center">
                {isLoading && (
                    <div className="text-center">
                        <p className="text-lg text-text-secondary">{analysisSteps[analysisStep]}</p>
                    </div>
                )}
                {error && <p className="text-accent-red">{error}</p>}
                {result && <AnalysisResultDisplay result={result} />}
                {!isLoading && !result && !error && <p className="text-text-secondary">Submit transaction details to begin analysis.</p>}
            </div>
        </div>
    );
};

export default TransactionAnalyzer;