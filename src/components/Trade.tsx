import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { formatCurrency, formatNumber, formatPercent } from '../utils/formatters';
import { TrendingUp, TrendingDown, DollarSign, Package, Percent } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const Trade: React.FC = () => {
  const { nations, tradeGoods, adjustTariff, manipulateCurrency } = useGameStore();
  const [selectedNation, setSelectedNation] = useState(Object.keys(nations)[0]);
  const [tariffTarget, setTariffTarget] = useState('');
  const [tariffRate, setTariffRate] = useState(0);

  const nation = nations[selectedNation];

  // Calculate export/import values
  const exportData = Object.entries(nation.exports).map(([goodId, quantity]) => ({
    name: tradeGoods[goodId]?.name || goodId,
    value: quantity * (tradeGoods[goodId]?.basePrice || 1000),
    quantity,
  }));

  const importData = Object.entries(nation.imports).map(([goodId, quantity]) => ({
    name: tradeGoods[goodId]?.name || goodId,
    value: quantity * (tradeGoods[goodId]?.basePrice || 1000),
    quantity,
  }));

  const totalExports = exportData.reduce((sum, item) => sum + item.value, 0);
  const totalImports = importData.reduce((sum, item) => sum + item.value, 0);

  // Top trading partners (nations we have tariffs with or agreements)
  const tradingPartners = Object.keys(nations).filter((id) => id !== selectedNation);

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

      {/* Trade Overview */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Total Exports</span>
            <TrendingUp className="text-green-400" size={20} />
          </div>
          <div className="text-2xl font-bold text-green-400">{formatCurrency(totalExports, nation.currency)}</div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Total Imports</span>
            <TrendingDown className="text-red-400" size={20} />
          </div>
          <div className="text-2xl font-bold text-red-400">{formatCurrency(totalImports, nation.currency)}</div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Trade Balance</span>
            <DollarSign className={nation.tradeBalance >= 0 ? 'text-green-400' : 'text-red-400'} size={20} />
          </div>
          <div className={`text-2xl font-bold ${nation.tradeBalance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {formatCurrency(nation.tradeBalance, nation.currency)}
          </div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Exchange Rate</span>
            <Percent className="text-blue-400" size={20} />
          </div>
          <div className="text-2xl font-bold text-white">
            1 USD = {nation.exchangeRate.toFixed(2)} {nation.currency}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Exports */}
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <TrendingUp className="mr-2 text-green-400" size={20} />
            Exports
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={exportData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={100} />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #1e293b',
                  borderRadius: '8px',
                }}
                formatter={(value: any) => formatCurrency(value, nation.currency)}
              />
              <Bar dataKey="value" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {exportData.map((item) => (
              <div key={item.name} className="flex justify-between text-sm">
                <span className="text-gray-400">{item.name}</span>
                <span className="text-white font-medium">{formatNumber(item.quantity)} units</span>
              </div>
            ))}
          </div>
        </div>

        {/* Imports */}
        <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <TrendingDown className="mr-2 text-red-400" size={20} />
            Imports
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={importData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={100} />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #1e293b',
                  borderRadius: '8px',
                }}
                formatter={(value: any) => formatCurrency(value, nation.currency)}
              />
              <Bar dataKey="value" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {importData.map((item) => (
              <div key={item.name} className="flex justify-between text-sm">
                <span className="text-gray-400">{item.name}</span>
                <span className="text-white font-medium">{formatNumber(item.quantity)} units</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tariff Management */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Tariff Management</h3>

        <div className="mb-6 p-4 bg-dark-bg rounded-lg">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Target Nation</label>
              <select
                value={tariffTarget}
                onChange={(e) => setTariffTarget(e.target.value)}
                className="w-full bg-dark-card text-white px-4 py-2 rounded-lg border border-dark-border focus:outline-none focus:border-blue-500"
              >
                <option value="">Select nation...</option>
                {tradingPartners.map((id) => (
                  <option key={id} value={id}>
                    {nations[id].flag} {nations[id].name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Tariff Rate (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={tariffRate}
                onChange={(e) => setTariffRate(Number(e.target.value))}
                className="w-full bg-dark-card text-white px-4 py-2 rounded-lg border border-dark-border focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  if (tariffTarget) {
                    adjustTariff(nation.id, tariffTarget, tariffRate);
                    setTariffTarget('');
                    setTariffRate(0);
                  }
                }}
                disabled={!tariffTarget}
                className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-all font-semibold"
              >
                Set Tariff
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-400 mb-3">Current Tariffs</h4>
          {Object.entries(nation.tariffs).length === 0 ? (
            <p className="text-gray-400 text-sm">No tariffs set</p>
          ) : (
            Object.entries(nation.tariffs).map(([targetId, rate]) => {
              const targetNation = nations[targetId];
              return (
                <div key={targetId} className="flex items-center justify-between p-3 bg-dark-bg rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{targetNation?.flag}</span>
                    <span className="text-white font-medium">{targetNation?.name}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-yellow-400 font-semibold">{formatPercent(rate)}</span>
                    <button
                      onClick={() => adjustTariff(nation.id, targetId, 0)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Currency Manipulation */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Currency Manipulation</h3>
        <p className="text-gray-400 text-sm mb-4">
          Adjust your currency exchange rate to make exports cheaper or imports more expensive.
        </p>
        <div className="flex space-x-4">
          <button
            onClick={() => manipulateCurrency(nation.id, 0.05)}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all font-semibold"
          >
            Devalue Currency (-5%)
          </button>
          <button
            onClick={() => manipulateCurrency(nation.id, -0.05)}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all font-semibold"
          >
            Strengthen Currency (+5%)
          </button>
        </div>
        <div className="mt-4 p-3 bg-yellow-900 bg-opacity-30 border border-yellow-700 rounded-lg">
          <p className="text-yellow-200 text-sm">
            <strong>Warning:</strong> Currency manipulation can affect trade balance, inflation, and international relations.
          </p>
        </div>
      </div>

      {/* Trade Agreements */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Trade Agreements</h3>
        <div className="grid grid-cols-2 gap-3">
          {nation.tradeAgreements.length === 0 ? (
            <p className="text-gray-400 text-sm col-span-2">No trade agreements</p>
          ) : (
            nation.tradeAgreements.map((partnerId) => {
              const partner = nations[partnerId];
              if (!partner) return null;
              return (
                <div key={partnerId} className="flex items-center space-x-3 p-3 bg-dark-bg rounded-lg">
                  <span className="text-2xl">{partner.flag}</span>
                  <div>
                    <div className="text-white font-medium">{partner.name}</div>
                    <div className="text-xs text-green-400">Free Trade Agreement</div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Trade Goods Market */}
      <div className="bg-dark-card rounded-xl p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Global Trade Goods</h3>
        <div className="grid grid-cols-3 gap-4">
          {Object.values(tradeGoods).map((good) => (
            <div key={good.id} className="p-4 bg-dark-bg rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">{good.name}</span>
                <Package size={16} className="text-gray-400" />
              </div>
              <div className="text-sm text-gray-400 mb-1">Category: {good.category}</div>
              <div className="text-lg text-green-400 font-semibold">${good.basePrice.toFixed(2)}</div>
              <div className="text-xs text-gray-500">Volatility: {formatPercent(good.volatility * 100)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
