
export enum EnergySource {
  SOLAR = 'Solar',
  WIND = 'Wind',
}

export enum CertificateStatus {
  ISSUED = 'Issued',
  RETIRED = 'Retired',
}

export enum VerificationStatus {
  PENDING = 'Pending Verification',
  VERIFIED = 'Verified',
  REJECTED = 'Rejected',
  CERTIFIED = 'Certified'
}

export interface Producer {
  id: string;
  name: string;
  location: string;
  energySource: EnergySource;
  capacityMW: number;
}

export interface GenerationBatch {
  id: string;
  producerId: string;
  energyMWh: number;
  generationDate: string;
  submissionDate: string;
  status: VerificationStatus;
  verifierNotes?: string;
}

export interface Certificate {
  id: string;
  producer: Producer;
  generationBatchId: string;
  energyMWh: number;
  energySource: EnergySource;
  issueDate: string;
  status: CertificateStatus;
  owner: string; // Wallet address
}

export interface Transaction {
  txHash: string;
  timestamp: string;
  from: string;
  to: string;
  action: string;
}

export type ViewType = 'dashboard' | 'registry' | 'producer' | 'verifier' | 'verify';
