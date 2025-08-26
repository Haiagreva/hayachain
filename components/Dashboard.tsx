
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Card from './common/Card';
import { CERTIFICATES, PRODUCERS } from '../constants';
import { EnergySource } from '../types';
import { IndiaMapIcon, SolarIcon, WindIcon, CertificateIcon } from './icons/Icons';

const Dashboard: React.FC = () => {
    const totalEnergyCertified = CERTIFICATES.reduce((sum, cert) => sum + cert.energyMWh, 0);
    const totalCertificates = CERTIFICATES.length;
    const totalProducers = PRODUCERS.length;

    const energyData = [
        { name: 'Jan', Solar: 4000, Wind: 2400 },
        { name: 'Feb', Solar: 3000, Wind: 1398 },
        { name: 'Mar', Solar: 2000, Wind: 9800 },
        { name: 'Apr', Solar: 2780, Wind: 3908 },
        { name: 'May', Solar: 1890, Wind: 4800 },
        { name: 'Jun', Solar: 2390, Wind: 3800 },
    ];
    
    const energyMixData = [
        { name: 'Solar', value: CERTIFICATES.filter(c => c.energySource === EnergySource.SOLAR).reduce((s, c) => s + c.energyMWh, 0) },
        { name: 'Wind', value: CERTIFICATES.filter(c => c.energySource === EnergySource.WIND).reduce((s, c) => s + c.energyMWh, 0) },
    ];

    const COLORS = ['#F97316', '#4F46E5']; // Orange for Solar, Indigo for Wind

    const StatCard: React.FC<{ icon: React.ReactNode; title: string; value: string; }> = ({ icon, title, value }) => (
        <Card className="flex items-center p-4">
            <div className="mr-4 text-primary">{icon}</div>
            <div>
                <p className="text-sm font-medium text-text-secondary">{title}</p>
                <p className="text-2xl font-bold text-text-primary">{value}</p>
            </div>
        </Card>
    );

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-text-primary">Dashboard</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={<CertificateIcon className="w-10 h-10"/>} title="Total Energy Certified" value={`${(totalEnergyCertified / 1000).toFixed(2)} GWh`} />
                <StatCard icon={<SolarIcon className="w-10 h-10"/>} title="Certificates Issued" value={totalCertificates.toLocaleString()} />
                <StatCard icon={<WindIcon className="w-10 h-10"/>} title="Registered Producers" value={totalProducers.toLocaleString()} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Monthly Energy Certified (MWh)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={energyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                            <XAxis dataKey="name" stroke="#94A3B8" />
                            <YAxis stroke="#94A3B8" />
                            <Tooltip contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #475569' }} cursor={{fill: 'rgba(71, 85, 105, 0.5)'}}/>
                            <Legend />
                            <Bar dataKey="Solar" fill="#F97316" />
                            <Bar dataKey="Wind" fill="#4F46E5" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                <Card>
                     <h3 className="text-lg font-semibold text-text-primary mb-4">Energy Mix</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={energyMixData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                {energyMixData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                             <Tooltip contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #475569' }}/>
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            <Card>
                <h3 className="text-lg font-semibold text-text-primary mb-4">Producer Locations in India</h3>
                <div className="relative flex justify-center items-center h-96">
                    <IndiaMapIcon className="w-full h-full text-bg-light/50" />
                    {/* Mock locations */}
                    <div className="absolute top-[35%] left-[15%] text-center">
                         <div className="w-3 h-3 bg-primary rounded-full ring-2 ring-primary/50 animate-pulse"></div>
                         <span className="text-xs text-text-secondary">Gujarat</span>
                    </div>
                     <div className="absolute top-[70%] left-[25%] text-center">
                         <div className="w-3 h-3 bg-secondary rounded-full ring-2 ring-secondary/50 animate-pulse"></div>
                         <span className="text-xs text-text-secondary">Tamil Nadu</span>
                    </div>
                     <div className="absolute top-[30%] left-[30%] text-center">
                         <div className="w-3 h-3 bg-primary rounded-full ring-2 ring-primary/50 animate-pulse"></div>
                         <span className="text-xs text-text-secondary">Rajasthan</span>
                    </div>
                    <div className="absolute top-[55%] left-[20%] text-center">
                         <div className="w-3 h-3 bg-secondary rounded-full ring-2 ring-secondary/50 animate-pulse"></div>
                         <span className="text-xs text-text-secondary">Maharashtra</span>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default Dashboard;
