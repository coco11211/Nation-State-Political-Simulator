import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { formatPercent, getIdeologyColor } from '../utils/formatters';
import { Users, Vote, AlertCircle, TrendingUp, Shield, Flame } from 'lucide-react';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export const Political: React.FC = () => {
  const { nations, holdElection, attemptCoup } = useGameStore();
  const [selectedNation, setSelectedNation] = useState(Object.keys(nations)[0]);

  const nation = nations[selectedNation];

  const publicOpinionData = [
    { subject: 'Economic', value: nation.publicOpinion.economicSatisfaction },
    { subject: 'Political', value: nation.publicOpinion.politicalSatisfaction },
    { subject: 'Security', value: nation.publicOpinion.securitySatisfaction },
    { subject: 'Government', value: nation.publicOpinion.governmentApproval },
  ];

  const partyData = nation.parties.map((party) => ({
    name: party.name,
    popularity: party.popularity,
    color: party.color,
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

      {/* Political Overview */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Stability</span>
            <Shield className={nation.stability > 60 ? 'text-green-400' : 'text-red-400'} size={20} />
          </div>
          <div className={`text-2xl font-bold ${nation.stability > 60 ? 'text-green-400' : 'text-red-400'}`}>
            {formatPercent(nation.stability)}
          </div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Coup Risk</span>
            <AlertCircle className={nation.coupRisk > 40 ? 'text-red-400' : 'text-yellow-400'} size={20} />
          </div>
          <div className={`text-2xl font-bold ${nation.coupRisk > 40 ? 'text-red-400' : 'text-yellow-400'}`}>
            {formatPercent(nation.coupRisk)}
          </div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Unrest Level</span>
            <Flame className={nation.unrestLevel > 50 ? 'text-red-400' : 'text-orange-400'} size={20} />
          </div>
          <div className={`text-2xl font-bold ${nation.unrestLevel > 50 ? 'text-red-400' : 'text-orange-400'}`}>
            {formatPercent(nation.unrestLevel)}
          </div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Democracy Index</span>
            <TrendingUp className={nation.democraticIndex > 60 ? 'text-green-400' : 'text-red-400'} size={20} />
          </div>
          <div className={`text-2xl font-bold ${nation.democraticIndex > 60 ? 'text-green-400' : 'text-red-400'}`}>
            {formatPercent(nation.democraticIndex)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Party Popularity */}
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Users className="mr-2" size={20} />
            Party Popularity
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={partyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 12 }} />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #1e293b',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="popularity" fill="#3b82f6">
                {partyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Public Opinion */}
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4">Public Opinion</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={publicOpinionData}>
              <PolarGrid stroke="#1e293b" />
              <PolarAngleAxis dataKey="subject" stroke="#64748b" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#64748b" />
              <Radar name="Opinion" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #1e293b',
                  borderRadius: '8px',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Political Parties */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Political Parties</h3>
        <div className="space-y-3">
          {nation.parties.map((party) => (
            <div
              key={party.id}
              className={`p-4 rounded-lg border-2 ${
                party.inPower ? 'border-yellow-500 bg-yellow-900 bg-opacity-20' : 'border-dark-border bg-dark-bg'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: party.color }} />
                    <span className="text-white font-semibold text-lg">{party.name}</span>
                    {party.inPower && (
                      <span className="px-3 py-1 bg-yellow-600 text-white text-xs rounded-full font-semibold">
                        IN POWER
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span>Ideology: <span style={{ color: getIdeologyColor(party.ideology) }}>{party.ideology}</span></span>
                    <span>Corruption: {formatPercent(party.corruptionLevel)}</span>
                  </div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-400">Popularity</span>
                      <span className="text-white font-semibold">{formatPercent(party.popularity)}</span>
                    </div>
                    <div className="w-full bg-dark-border rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{ width: `${party.popularity}%`, backgroundColor: party.color }}
                      />
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {party.policies.map((policy, idx) => (
                      <span key={idx} className="px-2 py-1 bg-dark-border text-gray-300 text-xs rounded">
                        {policy}
                      </span>
                    ))}
                  </div>
                </div>

                {!party.inPower && nation.governmentType !== 'one-party-state' && (
                  <button
                    onClick={() => attemptCoup(nation.id, party.id)}
                    className="ml-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all text-sm font-semibold"
                  >
                    Attempt Coup
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Political Actions</h3>
        <div className="flex space-x-4">
          {nation.governmentType !== 'one-party-state' && nation.governmentType !== 'autocracy' && (
            <button
              onClick={() => holdElection(nation.id)}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all font-semibold"
            >
              <Vote size={20} />
              <span>Hold Election</span>
            </button>
          )}
          {nation.nextElectionDate && (
            <div className="flex items-center px-6 py-3 bg-dark-bg rounded-lg">
              <span className="text-gray-400 text-sm">
                Next Election: {new Date(nation.nextElectionDate).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Recent Political Events */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Events</h3>
        <div className="space-y-2">
          {nation.recentEvents.filter((e) => e.type === 'election' || e.type === 'coup' || e.type === 'political').length === 0 ? (
            <p className="text-gray-400 text-sm">No recent political events</p>
          ) : (
            nation.recentEvents
              .filter((e) => e.type === 'election' || e.type === 'coup' || e.type === 'political')
              .map((event) => (
                <div key={event.id} className="p-3 bg-dark-bg rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium">{event.title}</div>
                      <div className="text-sm text-gray-400">{event.description}</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      event.severity === 'critical' ? 'bg-red-900 text-red-200' :
                      event.severity === 'high' ? 'bg-orange-900 text-orange-200' :
                      'bg-yellow-900 text-yellow-200'
                    }`}>
                      {event.severity}
                    </span>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
};
