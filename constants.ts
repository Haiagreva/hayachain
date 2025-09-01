
import { Producer, GenerationBatch, Certificate, EnergySource, VerificationStatus, CertificateStatus, Transaction } from './types';

export const PRODUCERS: Producer[] = [
  { id: 'P001', name: 'Gujarat Solar Park', location: 'Gujarat', energySource: EnergySource.SOLAR, capacityMW: 2000 },
  { id: 'P002', name: 'Muppandal Wind Farm', location: 'Tamil Nadu', energySource: EnergySource.WIND, capacityMW: 1500 },
  { id: 'P003', name: 'Rajasthan Sun Power', location: 'Rajasthan', energySource: EnergySource.SOLAR, capacityMW: 750 },
  { id: 'P004', name: 'Vayu Shakti Wind', location: 'Maharashtra', energySource: EnergySource.WIND, capacityMW: 500 },
];

export const GENERATION_BATCHES: GenerationBatch[] = [
  { id: 'B01', producerId: 'P001', energyMWh: 5000, generationDate: '2024-05-01', submissionDate: '2024-05-05', status: VerificationStatus.CERTIFIED },
  { id: 'B02', producerId: 'P002', energyMWh: 7500, generationDate: '2024-05-01', submissionDate: '2024-05-06', status: VerificationStatus.CERTIFIED },
  { id: 'B03', producerId: 'P003', energyMWh: 3000, generationDate: '2024-05-10', submissionDate: '2024-05-12', status: VerificationStatus.VERIFIED },
  { id: 'B04', producerId: 'P004', energyMWh: 2000, generationDate: '2024-05-15', submissionDate: '2024-05-16', status: VerificationStatus.PENDING },
  { id: 'B05', producerId: 'P001', energyMWh: 4800, generationDate: '2024-05-20', submissionDate: '2024-05-21', status: VerificationStatus.PENDING },
  { id: 'B06', producerId: 'P002', energyMWh: 7200, generationDate: '2024-05-22', submissionDate: '2024-05-23', status: VerificationStatus.REJECTED, verifierNotes: 'Inconsistent meter readings.' },
];

export const CERTIFICATES: Certificate[] = [
  { id: 'REC-IND-SOL-2024-0001', producer: PRODUCERS[0], generationBatchId: 'B01', energyMWh: 5000, energySource: EnergySource.SOLAR, issueDate: '2024-05-10', status: CertificateStatus.ISSUED, owner: '0x1a2b...c3d4' },
  { id: 'REC-IND-WND-2024-0002', producer: PRODUCERS[1], generationBatchId: 'B02', energyMWh: 7500, energySource: EnergySource.WIND, issueDate: '2024-05-11', status: CertificateStatus.ISSUED, owner: '0x5e6f...g7h8' },
  // FIX: Added missing 'energySource' property to satisfy the Certificate interface.
  { id: 'REC-IND-SOL-2024-0003', producer: PRODUCERS[0], generationBatchId: 'B01', energyMWh: 2000, energySource: EnergySource.SOLAR, issueDate: '2024-05-10', status: CertificateStatus.RETIRED, owner: '0x9i0j...k1l2' },
];

export const MOCK_TRANSACTIONS: Record<string, Transaction[]> = {
  'REC-IND-SOL-2024-0001': [
    { txHash: '0xabc...123', timestamp: '2024-05-10 09:00 UTC', from: '0x000...000', to: 'VoltLedger Mint', action: 'Certificate Minted' },
    { txHash: '0xdef...456', timestamp: '2024-05-10 09:01 UTC', from: 'VoltLedger Mint', to: '0x1a2b...c3d4', action: 'Initial Distribution' },
  ],
  'REC-IND-WND-2024-0002': [
    { txHash: '0xghi...789', timestamp: '2024-05-11 11:30 UTC', from: '0x000...000', to: 'VoltLedger Mint', action: 'Certificate Minted' },
    { txHash: '0xjkl...012', timestamp: '2024-05-11 11:31 UTC', from: 'VoltLedger Mint', to: '0x5e6f...g7h8', action: 'Initial Distribution' },
  ],
  'REC-IND-SOL-2024-0003': [
     { txHash: '0xmno...345', timestamp: '2024-05-10 09:00 UTC', from: '0x000...000', to: 'VoltLedger Mint', action: 'Certificate Minted' },
     { txHash: '0xpqr...678', timestamp: '2024-05-10 09:01 UTC', from: 'VoltLedger Mint', to: '0x9i0j...k1l2', action: 'Initial Distribution' },
     { txHash: '0xstu...901', timestamp: '2024-05-20 14:00 UTC', from: '0x9i0j...k1l2', to: '0x000...000', action: 'Certificate Retired' },
  ],
};