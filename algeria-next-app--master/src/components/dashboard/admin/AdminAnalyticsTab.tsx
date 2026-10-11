"use client";

import React from "react";

interface DistributionItem {
  name: string;
  count: number;
  percentage: number;
}

interface MarketInsights {
  topDemanded: Array<{ skill: string; count: number }>;
  topAvailable: Array<{ skill: string; count: number }>;
  rareSkills: Array<{ skill: string; demand: number; supply: number }>;
}

interface AdminAnalyticsTabProps {
  realWilayaDistribution: DistributionItem[];
  realSectorDistribution: DistributionItem[];
  marketInsights: MarketInsights;
  realJobsCount: number;
  realCandidatesCount: number;
}

export const AdminAnalyticsTab: React.FC<AdminAnalyticsTabProps> = ({
  realWilayaDistribution,
  realSectorDistribution,
  marketInsights,
  realJobsCount,
  realCandidatesCount,
}) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h4 className="font-bold text-slate-900 text-sm mb-4">
            Répartition par Wilaya de l&apos;Offre
          </h4>
          {realWilayaDistribution.length > 0 ? (
            <div className="space-y-3">
              {realWilayaDistribution.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-700">
                      {item.name} ({item.count})
                    </span>
                    <span className="text-[#ed952b]">{item.percentage}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#ed952b] to-amber-400 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(item.percentage, 5)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-400">
              Aucune donnée géographique enregistrée pour l&apos;instant.
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h4 className="font-bold text-slate-900 text-sm mb-4">
            Secteurs & Domaines des Offres
          </h4>
          {realSectorDistribution.length > 0 ? (
            <div className="space-y-3">
              {realSectorDistribution.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-700">
                      {item.name} ({item.count})
                    </span>
                    <span className="text-[#3662e3]">{item.percentage}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#3662e3] to-indigo-400 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(item.percentage, 5)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-400">
              Aucun secteur d&apos;activité enregistré pour l&apos;instant.
            </div>
          )}
        </div>
      </div>

      {/* MARKET INSIGHTS SECTION */}
      <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-900 rounded-3xl p-6 sm:p-8 border border-indigo-700 shadow-xl text-white">
        <div className="flex items-center gap-3 mb-6">
          <span className="material-symbols-outlined text-indigo-300 text-3xl">query_stats</span>
          <div>
            <h3 className="font-extrabold text-xl text-white tracking-tight">
              Agent Intelligence (Market Insights)
            </h3>
            <p className="text-indigo-200 text-xs mt-1">
              Analyse temps réel de {realJobsCount} offres et {realCandidatesCount} talents sur la plateforme.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-emerald-400 text-sm">trending_up</span>
              Top Demande (Entreprises)
            </h4>
            <div className="space-y-3">
              {marketInsights.topDemanded.length > 0 ? (
                marketInsights.topDemanded.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-indigo-100 capitalize">{item.skill}</span>
                      <span className="text-indigo-300 font-bold">{item.count}</span>
                    </div>
                    <div className="w-full bg-indigo-950/50 rounded-full h-1.5">
                      <div
                        className="bg-emerald-400 h-1.5 rounded-full"
                        style={{
                          width: `${Math.min(
                            100,
                            realJobsCount > 0 ? (item.count / realJobsCount) * 100 * 3 : 0
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-indigo-300 italic">Données insuffisantes</p>
              )}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-400 text-sm">people</span>
              Top Disponibilité (Talents)
            </h4>
            <div className="space-y-3">
              {marketInsights.topAvailable.length > 0 ? (
                marketInsights.topAvailable.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-indigo-100 capitalize">{item.skill}</span>
                      <span className="text-indigo-300 font-bold">{item.count}</span>
                    </div>
                    <div className="w-full bg-indigo-950/50 rounded-full h-1.5">
                      <div
                        className="bg-blue-400 h-1.5 rounded-full"
                        style={{
                          width: `${Math.min(
                            100,
                            realCandidatesCount > 0 ? (item.count / realCandidatesCount) * 100 * 3 : 0
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-indigo-300 italic">Données insuffisantes</p>
              )}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-amber-400 text-sm">diamond</span>
              Compétences Rares (Gaps)
            </h4>
            <div className="space-y-3">
              {marketInsights.rareSkills.length > 0 ? (
                marketInsights.rareSkills.map((item, idx) => (
                  <div key={idx} className="bg-indigo-900/50 p-3 rounded-xl border border-indigo-700/50">
                    <p className="text-sm font-bold text-amber-300 capitalize">{item.skill}</p>
                    <p className="text-[10px] text-indigo-200 mt-1">
                      Demande: <span className="font-bold text-white">{item.demand}</span> offres |
                      Disponibilité: <span className="font-bold text-white">{item.supply}</span> talents
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-indigo-300 italic">Le marché est parfaitement équilibré !</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
