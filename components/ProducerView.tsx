
import React from 'react';
import Card from './common/Card';
import Tag from './common/Tag';
import { GENERATION_BATCHES, PRODUCERS } from '../constants';
import Button from './common/Button';

const ProducerView: React.FC = () => {
    // Assuming a logged-in producer (P001) for this mock view
    const producerId = 'P001';
    const producer = PRODUCERS.find(p => p.id === producerId);
    const batches = GENERATION_BATCHES.filter(b => b.producerId === producerId);
  
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-text-primary">Producer Portal</h2>
                    <p className="text-text-secondary mt-1">Welcome, {producer?.name}</p>
                </div>
                <Button variant="primary">Submit New Batch</Button>
            </div>
            <Card>
                <h3 className="text-lg font-semibold text-text-primary mb-4">My Generation Batches</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-bg-lighter">
                        <thead className="bg-bg-light">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Batch ID</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Energy (MWh)</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Generation Date</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Submission Date</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-bg-light divide-y divide-bg-lighter">
                        {batches.map((batch) => (
                            <tr key={batch.id} className="hover:bg-bg-lighter/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-primary">{batch.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{batch.energyMWh.toLocaleString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{batch.generationDate}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{batch.submissionDate}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm"><Tag status={batch.status} /></td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default ProducerView;
