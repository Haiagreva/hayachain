
import React, { useState } from 'react';
import Card from './common/Card';
import Tag from './common/Tag';
import { Certificate, EnergySource, Transaction } from '../types';
import { CERTIFICATES, MOCK_TRANSACTIONS } from '../constants';
import { SolarIcon, WindIcon } from './icons/Icons';

const CertificateDetailsModal: React.FC<{ certificate: Certificate, onClose: () => void }> = ({ certificate, onClose }) => {
    const transactions = MOCK_TRANSACTIONS[certificate.id] || [];
    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50" onClick={onClose}>
            <Card className="w-full max-w-2xl mx-4" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-primary">{certificate.id}</h3>
                    <button onClick={onClose} className="text-text-secondary hover:text-text-primary">&times;</button>
                </div>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div><span className="font-semibold text-text-secondary">Producer:</span> {certificate.producer.name}</div>
                    <div><span className="font-semibold text-text-secondary">Location:</span> {certificate.producer.location}</div>
                    <div><span className="font-semibold text-text-secondary">Energy Source:</span> {certificate.energySource}</div>
                    <div><span className="font-semibold text-text-secondary">Energy:</span> {certificate.energyMWh.toLocaleString()} MWh</div>
                    <div><span className="font-semibold text-text-secondary">Issue Date:</span> {certificate.issueDate}</div>
                    <div><span className="font-semibold text-text-secondary">Status:</span> <Tag status={certificate.status} /></div>
                    <div className="md:col-span-2"><span className="font-semibold text-text-secondary">Current Owner:</span> <span className="font-mono text-xs">{certificate.owner}</span></div>
                </div>
                
                <h4 className="mt-6 mb-2 font-semibold text-text-primary">Transaction History</h4>
                <div className="max-h-60 overflow-y-auto border border-bg-lighter rounded-md p-2">
                    {transactions.map((tx) => (
                        <div key={tx.txHash} className="p-2 border-b border-bg-lighter last:border-b-0 text-xs">
                           <p className="font-semibold text-text-primary">{tx.action}</p>
                           <p><span className="text-text-secondary">Timestamp:</span> {tx.timestamp}</p>
                           <p><span className="text-text-secondary">From:</span> <span className="font-mono">{tx.from}</span></p>
                           <p><span className="text-text-secondary">To:</span> <span className="font-mono">{tx.to}</span></p>
                           <p><span className="text-text-secondary">Tx Hash:</span> <span className="font-mono">{tx.txHash}</span></p>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};


const RegistryView: React.FC = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  const getEnergyIcon = (source: EnergySource) => {
    switch (source) {
      case EnergySource.SOLAR:
        return <SolarIcon className="w-5 h-5 text-yellow-400" />;
      case EnergySource.WIND:
        return <WindIcon className="w-5 h-5 text-blue-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-text-primary">Certificate Registry</h2>
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-bg-lighter">
            <thead className="bg-bg-light">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Certificate ID</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Producer</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Energy (MWh)</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Source</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Status</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Details</span></th>
              </tr>
            </thead>
            <tbody className="bg-bg-light divide-y divide-bg-lighter">
              {CERTIFICATES.map((cert) => (
                <tr key={cert.id} className="hover:bg-bg-lighter/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-primary">{cert.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">{cert.producer.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">{cert.energyMWh.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                    <div className="flex items-center">
                      {getEnergyIcon(cert.energySource)}
                      <span className="ml-2">{cert.energySource}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm"><Tag status={cert.status} /></td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => setSelectedCertificate(cert)} className="text-secondary hover:underline">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {selectedCertificate && <CertificateDetailsModal certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />}
    </div>
  );
};

export default RegistryView;
