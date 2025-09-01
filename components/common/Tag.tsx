
import React from 'react';
import { CertificateStatus, VerificationStatus } from '../../types';

interface TagProps {
  status: CertificateStatus | VerificationStatus;
}

const Tag: React.FC<TagProps> = ({ status }) => {
  const statusStyles: { [key: string]: string } = {
    [CertificateStatus.ISSUED]: 'bg-accent/20 text-accent border border-accent/30',
    [CertificateStatus.RETIRED]: 'bg-slate-500/20 text-slate-500 border border-slate-500/30',
    [VerificationStatus.PENDING]: 'bg-yellow-500/20 text-yellow-600 border border-yellow-500/30',
    [VerificationStatus.VERIFIED]: 'bg-secondary/20 text-indigo-500 border border-secondary/30',
    [VerificationStatus.CERTIFIED]: 'bg-primary/20 text-primary border border-primary/30',
    [VerificationStatus.REJECTED]: 'bg-red-500/20 text-red-500 border border-red-500/30',
  };

  return (
    <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${statusStyles[status] || 'bg-gray-500/20 text-gray-400'}`}>
      {status}
    </span>
  );
};

export default Tag;
