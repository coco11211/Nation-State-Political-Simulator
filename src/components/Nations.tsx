import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { formatCurrency, formatNumber, formatPercent, getStatusColor } from '../utils/formatters';
import {
  Users,
  DollarSign,
  TrendingUp,
  Building2,
  Shield,
  Award,
  Flag,
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const Nations: React.FC = () => {
  const { nations } = useGameStore();
  const [selectedNation, setSelectedNation] = useState(Object.keys(nations)[0]);

  const nation = nations[selectedNation];

  // Mock historical data (in real app, this would be tracked over time)
  const economicTrend = Array.from({ length: 30 }, (_, i) => ({
    day: i,
    gdp: nation.gdp * (1 + (Math.random() - 0.5) * 0.05),
    unemployment: nation.unemployment + (Math.random() - 0.5) * 2,
    inflation: nation.inflation + (Math.random() - 0.5) * 1,
  }));

  const stabilityTrend = Array.from({ length: 30 }, (_, i) => ({
    day: i,
    stability: nation.stability + (Math.random() - 0.5) * 10,
    approval: nation.publicOpinion.governmentApproval + (Math.random() - 0.5) * 15,
  }));

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Nation Selector */}
      <div className="bg-dark-card rounded-xl p-4 border border-dark-border">
        <label className="text-gray-400 text-sm mb-2 block">Select Nation</label>
        <select
          value={selectedNation}
          onChange={(e) => setSelectedNation(e.target.value)}
          className="w-full bg-dark-bg text-white px-4 py-2 rounded-lg border border-dark-border focus:outline-none focus:border-blue-500"
        >
          {Object.values(nations).map((n) => (
            <option key={n.id} value={n.id}>
              {n.flag} {n.name}
            </option>
          ))}
        </select>
      </div>

      {/* Nation Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-xl p-8 border border-blue-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="text-8xl">{nation.flag}</span>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{nation.name}</h1>
              <div className="flex items-center space-x-4 text-lg">
                <span className="text-blue-200">
                  <Flag size={16} className="inline mr-1" />
                  Capital: {nation.capital}
                </span>
                <span className="text-blue-200">
                  <Building2 size={16} className="inline mr-1" />
                  {nation.governmentType}
                </span>
              </div>
              <div className="mt-2 text-blue-300">Ruler: {nation.ruler}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Population</span>
            <Users className="text-blue-400" size={20} />
          </div>
          <div className="text-2xl font-bold text-white">{formatNumber(nation.population)}</div>
          <div className="text-xs text-gray-400 mt-1">Total citizens</div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">GDP</span>
            <DollarSign className="text-green-400" size={20} />
          </div>
          <div className="text-2xl font-bold text-white">{formatCurrency(nation.gdp, nation.currency)}</div>
          <div className="text-xs text-gray-400 mt-1">
            Per capita: {formatCurrency(nation.gdpPerCapita, nation.currency)}
          </div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Stability</span>
            <Shield className={getStatusColor(nation.stability)} size={20} />
          </div>
          <div className={`text-2xl font-bold ${getStatusColor(nation.stability)}`}>
            {formatPercent(nation.stability)}
          </div>
          <div className="text-xs text-gray-400 mt-1">National stability</div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Democracy</span>
            <Award className={getStatusColor(nation.democraticIndex)} size={20} />
          </div>
          <div className={`text-2xl font-bold ${getStatusColor(nation.democraticIndex)}`}>
            {formatPercent(nation.democraticIndex)}
          </div>
          <div className="text-xs text-gray-400 mt-1">Freedom: {formatPercent(nation.freedomIndex)}</div>
        </div>
      </div>

      {/* Economic Indicators */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <TrendingUp className="mr-2" size={20} />
          Economic Indicators
        </h3>
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="p-4 bg-dark-bg rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Unemployment Rate</div>
            <div className={`text-2xl font-bold ${getStatusColor(100 - nation.unemployment * 10, true)}`}>
              {formatPercent(nation.unemployment)}
            </div>
          </div>
          <div className="p-4 bg-dark-bg rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Inflation Rate</div>
            <div className={`text-2xl font-bold ${getStatusColor(100 - nation.inflation * 20, true)}`}>
              {formatPercent(nation.inflation)}
            </div>
          </div>
          <div className="p-4 bg-dark-bg rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Exchange Rate</div>
            <div className="text-2xl font-bold text-white">
              {nation.exchangeRate.toFixed(2)} {nation.currency}/USD
            </div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={economicTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="day" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #1e293b',
                borderRadius: '8px',
              }}
            />
            <Line type="monotone" dataKey="unemployment" stroke="#ef4444" name="Unemployment %" />
            <Line type="monotone" dataKey="inflation" stroke="#f59e0b" name="Inflation %" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Political Status */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4">Political Status</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
              <span className="text-gray-400">Government Type</span>
              <span className="text-white font-semibold capitalize">{nation.governmentType}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
              <span className="text-gray-400">Economic System</span>
              <span className="text-white font-semibold capitalize">{nation.economicSystem}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
              <span className="text-gray-400">Corruption Level</span>
              <span className={`font-semibold ${getStatusColor(100 - nation.corruption, true)}`}>
                {formatPercent(nation.corruption)}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
              <span className="text-gray-400">Ruling Party</span>
              <span className="text-white font-semibold">
                {nation.parties.find((p) => p.inPower)?.name || 'None'}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4">Risk Assessment</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Coup Risk</span>
                <span className={`font-semibold ${getStatusColor(100 - nation.coupRisk, true)}`}>
                  {formatPercent(nation.coupRisk)}
                </span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    nation.coupRisk > 60
                      ? 'bg-red-500'
                      : nation.coupRisk > 30
                      ? 'bg-yellow-500'
                      : 'bg-green-500'
                  }`}
                  style={{ width: `${nation.coupRisk}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Unrest Level</span>
                <span className={`font-semibold ${getStatusColor(100 - nation.unrestLevel, true)}`}>
                  {formatPercent(nation.unrestLevel)}
                </span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    nation.unrestLevel > 60
                      ? 'bg-red-500'
                      : nation.unrestLevel > 30
                      ? 'bg-yellow-500'
                      : 'bg-green-500'
                  }`}
                  style={{ width: `${nation.unrestLevel}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Revolution Risk</span>
                <span className={`font-semibold ${getStatusColor(100 - nation.revolutionRisk, true)}`}>
                  {formatPercent(nation.revolutionRisk)}
                </span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    nation.revolutionRisk > 60
                      ? 'bg-red-500'
                      : nation.revolutionRisk > 30
                      ? 'bg-yellow-500'
                      : 'bg-green-500'
                  }`}
                  style={{ width: `${nation.revolutionRisk}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stability Trends */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Stability & Approval Trends</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={stabilityTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="day" stroke="#64748b" />
            <YAxis stroke="#64748b" domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #1e293b',
                borderRadius: '8px',
              }}
            />
            <Area
              type="monotone"
              dataKey="stability"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.3}
              name="Stability"
            />
            <Area
              type="monotone"
              dataKey="approval"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.3}
              name="Approval"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Resources & Production */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4">Natural Resources</h3>
          <div className="space-y-2">
            {Object.entries(nation.resources).length === 0 ? (
              <p className="text-gray-400 text-sm">No significant resources</p>
            ) : (
              Object.entries(nation.resources).map(([resource, quantity]) => (
                <div key={resource} className="flex justify-between p-3 bg-dark-bg rounded-lg">
                  <span className="text-gray-400 capitalize">{resource}</span>
                  <span className="text-white font-semibold">{formatNumber(quantity)} units</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4">Production Capacity</h3>
          <div className="space-y-2">
            {Object.entries(nation.production).length === 0 ? (
              <p className="text-gray-400 text-sm">No production data</p>
            ) : (
              Object.entries(nation.production).map(([good, rate]) => (
                <div key={good} className="flex justify-between p-3 bg-dark-bg rounded-lg">
                  <span className="text-gray-400 capitalize">{good}</span>
                  <span className="text-green-400 font-semibold">{formatNumber(rate)} units/year</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Treasury & Finances */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Treasury & Finances</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-dark-bg rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Treasury Balance</div>
            <div
              className={`text-2xl font-bold ${nation.treasuryBalance >= 0 ? 'text-green-400' : 'text-red-400'}`}
            >
              {formatCurrency(nation.treasuryBalance, nation.currency)}
            </div>
          </div>
          <div className="p-4 bg-dark-bg rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Trade Balance</div>
            <div className={`text-2xl font-bold ${nation.tradeBalance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {formatCurrency(nation.tradeBalance, nation.currency)}
            </div>
          </div>
          <div className="p-4 bg-dark-bg rounded-lg">
            <div className="text-sm text-gray-400 mb-1">Currency</div>
            <div className="text-2xl font-bold text-white">{nation.currency}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
