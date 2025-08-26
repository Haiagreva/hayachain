
import React, { useState } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { Certificate } from '../types';
import { CERTIFICATES } from '../constants';
import Tag from './common/Tag';

const VerifyView: React.FC = () => {
  const [certId, setCertId] = useState('');
  const [foundCertificate, setFoundCertificate] = useState<Certificate | null | undefined>(undefined);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId.trim()) return;
    const result = CERTIFICATES.find(c => c.id.toLowerCase() === certId.toLowerCase().trim());
    setFoundCertificate(result || null);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-text-primary">Verify Certificate</h2>
      <Card className="max-w-2xl mx-auto">
        <p className="text-text-secondary mb-4">Enter a Renewable Energy Certificate ID to verify its authenticity and view its details on the blockchain.</p>
        <form onSubmit={handleVerify} className="flex items-center space-x-2">
          <input
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder="e.g., REC-IND-SOL-2024-0001"
            className="w-full px-3 py-2 bg-bg-dark border border-bg-lighter rounded-md text-text-primary focus:ring-primary focus:border-primary"
          />
          <Button type="submit" variant="primary">Verify</Button>
        </form>
      </Card>

      {foundCertificate !== undefined && (
        <Card className="max-w-2xl mx-auto">
          {foundCertificate ? (
            <div>
              <h3 className="text-lg font-semibold text-primary mb-2">Certificate Found & Valid</h3>
              <div className="space-y-1 text-sm">
                <p><span className="font-semibold text-text-secondary">ID:</span> {foundCertificate.id}</p>
                <p><span className="font-semibold text-text-secondary">Producer:</span> {foundCertificate.producer.name}</p>
                <p><span className="font-semibold text-text-secondary">Energy:</span> {foundCertificate.energyMWh} MWh</p>
                <p><span className="font-semibold text-text-secondary">Source:</span> {foundCertificate.energySource}</p>
                <p><span className="font-semibold text-text-secondary">Issued:</span> {foundCertificate.issueDate}</p>
                <p><span className="font-semibold text-text-secondary">Status:</span> <Tag status={foundCertificate.status} /></p>
                <p><span className="font-semibold text-text-secondary">Owner:</span> <span className="font-mono text-xs">{foundCertificate.owner}</span></p>
              </div>
            </div>
          ) : (
            <div>
                <h3 className="text-lg font-semibold text-red-400">Certificate Not Found</h3>
                <p className="text-text-secondary">The certificate ID you entered does not match any record on the chain. Please check the ID and try again.</p>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

export default VerifyView;
