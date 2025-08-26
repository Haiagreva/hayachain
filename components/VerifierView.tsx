
import React, { useState } from 'react';
import Card from './common/Card';
import Tag from './common/Tag';
import { GenerationBatch, VerificationStatus } from '../types';
import { GENERATION_BATCHES, PRODUCERS } from '../constants';
import Button from './common/Button';

const VerifierView: React.FC = () => {
    const [batches, setBatches] = useState<GenerationBatch[]>(GENERATION_BATCHES);

    const handleUpdateStatus = (batchId: string, newStatus: VerificationStatus) => {
        // This is a mock update. In a real app, this would be a blockchain transaction.
        setBatches(batches.map(b => b.id === batchId ? { ...b, status: newStatus } : b));
        console.log(`Batch ${batchId} status updated to ${newStatus}`);
    };

    const getProducerName = (producerId: string) => {
        return PRODUCERS.find(p => p.id === producerId)?.name || 'Unknown Producer';
    }

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-text-primary">Verifier Portal</h2>
            <Card>
                <h3 className="text-lg font-semibold text-text-primary mb-4">Pending Verification Batches</h3>
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-bg-lighter">
                        <thead className="bg-bg-light">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Batch ID</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Producer</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Energy (MWh)</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Submitted</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-bg-light divide-y divide-bg-lighter">
                        {batches.map((batch) => (
                            <tr key={batch.id} className="hover:bg-bg-lighter/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-primary">{batch.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{getProducerName(batch.producerId)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{batch.energyMWh.toLocaleString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{batch.submissionDate}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm"><Tag status={batch.status} /></td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                                    {batch.status === VerificationStatus.PENDING && (
                                        <>
                                            <Button variant="success" onClick={() => handleUpdateStatus(batch.id, VerificationStatus.VERIFIED)}>Approve</Button>
                                            <Button variant="danger" onClick={() => handleUpdateStatus(batch.id, VerificationStatus.REJECTED)}>Reject</Button>
                                        </>
                                    )}
                                    {batch.status === VerificationStatus.VERIFIED && (
                                        <Button variant="primary" onClick={() => handleUpdateStatus(batch.id, VerificationStatus.CERTIFIED)}>Issue Certificate</Button>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default VerifierView;
