import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Card from './common/Card';
import { CERTIFICATES, PRODUCERS } from '../constants';
import { EnergySource } from '../types';
import { SolarIcon, WindIcon, CertificateIcon } from './icons/Icons';

const Dashboard: React.FC = () => {
    // New consistent data source for dashboard charts
    const monthlyCertificationData = [
        { name: 'Jan', Solar: 6500, Wind: 3200 },
        { name: 'Feb', Solar: 5800, Wind: 4100 },
        { name: 'Mar', Solar: 7200, Wind: 5500 },
        { name: 'Apr', Solar: 7800, Wind: 4800 },
        { name: 'May', Solar: 8100, Wind: 6200 },
        { name: 'Jun', Solar: 8500, Wind: 5900 },
    ];
    
    // Derive stats from the new data for consistency
    const totalEnergyCertified = monthlyCertificationData.reduce((sum, month) => sum + month.Solar + month.Wind, 0);
    const totalSolar = monthlyCertificationData.reduce((sum, month) => sum + month.Solar, 0);
    const totalWind = monthlyCertificationData.reduce((sum, month) => sum + month.Wind, 0);
    
    const energyMixData = [
        { name: 'Solar', value: totalSolar },
        { name: 'Wind', value: totalWind },
    ];

    // Other stats can still come from general constants
    const totalCertificates = CERTIFICATES.length;
    const totalProducers = PRODUCERS.length;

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
                <StatCard icon={<CertificateIcon className="w-10 h-10"/>} title="Total Energy Certified" value={`${(totalEnergyCertified * 1000).toLocaleString()} kWh`} />
                <StatCard icon={<SolarIcon className="w-10 h-10"/>} title="Certificates Issued" value={totalCertificates.toLocaleString()} />
                <StatCard icon={<WindIcon className="w-10 h-10"/>} title="Registered Producers" value={totalProducers.toLocaleString()} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Monthly Energy Certified (MWh)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={monthlyCertificationData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                            <XAxis dataKey="name" stroke="#64748B" />
                            <YAxis stroke="#64748B" />
                            <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', color: '#1