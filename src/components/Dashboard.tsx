import React from 'react';
import { useGameStore } from '../store/gameStore';
import { formatCurrency, formatNumber, formatPercent, getStatusColor } from '../utils/formatters';
import { TrendingUp, AlertTriangle, Activity } from 'lucide-react';
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export const Dashboard: React.FC = () => {
  const { nations, globalEvents } = useGameStore();

  const nationsList = Object.values(nations);

  // Calculate global statistics
  const totalGDP = nationsList.reduce((sum, n) => sum + n.gdp, 0);
  const totalPopulation = nationsList.reduce((sum, n) => sum + n.population, 0);
  const avgStability = nationsList.reduce((sum, n) => sum + n.stability, 0) / nationsList.length;
  const avgDemocracy = nationsList.reduce((sum, n) => sum + n.democraticIndex, 0) / nationsList.length;

  // High risk nations
  const highRiskNations = nationsList.filter((n) => n.coupRisk > 40 || n.unrestLevel > 50);

  // Government type distribution
  const govTypeData = Object.entries(
    nationsList.reduce((acc, n) => {
      acc[n.governmentType] = (acc[n.governmentType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }));

  const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
      {/* Global Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Global GDP</span>
            <TrendingUp className="text-green-400" size={20} />
          </div>
          <div className="text-2xl font-bold text-white">{formatCurrency(totalGDP, '$')}</div>
          <div className="text-xs text-green-400 mt-1">+2.3% this month</div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Total Population</span>
            <Activity className="text-blue-400" size={20} />
          </div>
          <div className="text-2xl font-bold text-white">{formatNumber(totalPopulation)}</div>
          <div className="text-xs text-gray-400 mt-1">{nationsList.length} nations</div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Avg Stability</span>
            <Activity className={getStatusColor(avgStability)} size={20} />
          </div>
          <div className={`text-2xl font-bold ${getStatusColor(avgStability)}`}>
            {formatPercent(avgStability)}
          </div>
          <div className="text-xs text-gray-400 mt-1">Global average</div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Democracy Index</span>
            <Activity className={getStatusColor(avgDemocracy)} size={20} />
          </div>
          <div className={`text-2xl font-bold ${getStatusColor(avgDemocracy)}`}>
            {formatPercent(avgDemocracy)}
          </div>
          <div className="text-xs text-gray-400 mt-1">Global average</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Government Types */}
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border col-span-1">
          <h3 className="text-lg font-semibold text-white mb-4">Government Types</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={govTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {govTypeData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* High Risk Nations */}
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <AlertTriangle className="text-red-400 mr-2" size={20} />
            High Risk Nations
          </h3>
          <div className="space-y-3">
            {highRiskNations.length === 0 ? (
              <p className="text-gray-400 text-sm">No high-risk nations at this time</p>
            ) : (
              highRiskNations.map((nation) => (
                <div key={nation.id} className="flex items-center justify-between p-3 bg-dark-bg rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{nation.flag}</span>
                    <div>
                      <div className="text-white font-medium">{nation.name}</div>
                      <div className="text-xs text-gray-400">{nation.governmentType}</div>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <div className="text-right">
                      <div className="text-xs text-gray-400">Coup Risk</div>
                      <div className="text-red-400 font-semibold">{formatPercent(nation.coupRisk)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-400">Unrest</div>
                      <div className="text-orange-400 font-semibold">{formatPercent(nation.unrestLevel)}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Nations Overview */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Nations Overview</h3>
        <div className="grid grid-cols-1 gap-3">
          {nationsList.map((nation) => (
            <div key={nation.id} className="p-4 bg-dark-bg rounded-lg hover:bg-opacity-70 transition-all cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-3xl">{nation.flag}</span>
                  <div>
                    <div className="text-white font-semibold text-lg">{nation.name}</div>
                    <div className="text-sm text-gray-400">
                      {nation.governmentType} • {nation.ruler}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-6">
                  <div className="text-right">
                    <div className="text-xs text-gray-400">GDP</div>
                    <div className="text-white font-medium">{formatCurrency(nation.gdp, nation.currency)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">Population</div>
                    <div className="text-white font-medium">{formatNumber(nation.population)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">Stability</div>
                    <div className={`font-semibold ${getStatusColor(nation.stability)}`}>
                      {formatPercent(nation.stability)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">Democracy</div>
                    <div className={`font-semibold ${getStatusColor(nation.democraticIndex)}`}>
                      {formatPercent(nation.democraticIndex)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">Trade Balance</div>
                    <div className={`font-medium ${nation.tradeBalance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {formatCurrency(nation.tradeBalance, nation.currency)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Global Events */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Global Events</h3>
        <div className="space-y-2">
          {globalEvents.slice(0, 10).map((event) => {
            const nation = nations[event.nationId];
            const severityColors = {
              low: 'bg-blue-900 text-blue-200',
              medium: 'bg-yellow-900 text-yellow-200',
              high: 'bg-orange-900 text-orange-200',
              critical: 'bg-red-900 text-red-200',
            };

            return (
              <div key={event.id} className="p-3 bg-dark-bg rounded-lg flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{nation?.flag}</span>
                  <div>
                    <div className="text-white font-medium">{event.title}</div>
                    <div className="text-sm text-gray-400">{event.description}</div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${severityColors[event.severity]}`}>
                  {event.severity}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
