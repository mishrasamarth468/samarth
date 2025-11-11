
export interface Flag {
  type: 'Price Anomaly' | 'Vendor Risk' | 'Document Mismatch' | 'Unusual Pattern' | 'Other';
  description: string;
}

export interface AnalysisResult {
  riskScore: number;
  summary: string;
  flags: Flag[];
  recommendation: 'Approve' | 'Manual Review Required' | 'Reject';
}

export interface TransactionDetails {
  vendor: string;
  itemDescription: string;
  quantity: string;
  pricePerItem: string;
  documentText?: string;
}
