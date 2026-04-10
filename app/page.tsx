'use client';

import React, { useState, useMemo } from 'react';
import { Search, Shield, ChevronDown, Upload } from 'lucide-react';
import { attackData } from '@/lib/attack-data';
import type { Tactic } from '@/lib/attack-data';
import { parseAttackData } from '@/lib/parse-attack-data';

export default function AttackFramework() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTechniques, setExpandedTechniques] = useState<Set<string>>(new Set());
  const [data, setData] = useState<Tactic[]>(attackData);
  const [fileName, setFileName] = useState<string>('');

  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;

    const query = searchQuery.toLowerCase();
    return data
      .map((tactic) => ({
        ...tactic,
        techniques: tactic.techniques.filter(
          (tech) =>
            tech.name.toLowerCase().includes(query) ||
            tech.code.toLowerCase().includes(query) ||
            tactic.name.toLowerCase().includes(query) ||
            tactic.code.toLowerCase().includes(query) ||
            tech.procedures.some(
              (proc) =>
                proc.title.toLowerCase().includes(query) ||
                proc.description.toLowerCase().includes(query)
            )
        )
      }))
      .filter((tactic) => tactic.techniques.length > 0 || tactic.name.toLowerCase().includes(query));
  }, [searchQuery, data]);

  const toggleTechnique = (techniqueId: string) => {
    const newSet = new Set(expandedTechniques);
    if (newSet.has(techniqueId)) {
      newSet.delete(techniqueId);
    } else {
      newSet.add(techniqueId);
    }
    setExpandedTechniques(newSet);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const content = await file.text();
      const parsedData = parseAttackData(content);
      
      if (parsedData.length > 0) {
        setData(parsedData);
        setFileName(file.name);
        setExpandedTechniques(new Set());
      } else {
        alert('No valid attack data found in the file. Please check the file format.');
      }
    } catch (error) {
      console.error('Error reading file:', error);
      alert('Error reading file. Please make sure it is a valid text or JSON file.');
    }
  };

  const resetToDefault = () => {
    setData(attackData);
    setFileName('');
    setExpandedTechniques(new Set());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#0f172a] to-[#1e293b]">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-[#00d9ff]/20 bg-[#0f172a]/80">
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-[#00d9ff]/10 border border-[#00d9ff]/30">
                <Shield size={28} className="text-[#00d9ff]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">MITRE ATT&CK Framework</h1>
                <p className="text-sm text-[#94a3b8] mt-1">
                  {fileName ? `Loaded: ${fileName}` : 'Attack Lifecycle Mapping & Analysis'}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <label className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#00ff88]/30 bg-[#00ff88]/5 hover:bg-[#00ff88]/10 transition-colors cursor-pointer text-[#00ff88] font-medium text-sm">
                <Upload size={18} />
                Upload File
                <input
                  type="file"
                  accept=".txt,.json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              {fileName && (
                <button
                  onClick={resetToDefault}
                  className="px-4 py-2.5 rounded-lg border border-[#ff3d3d]/30 bg-[#ff3d3d]/5 hover:bg-[#ff3d3d]/10 transition-colors text-[#ff3d3d] font-medium text-sm"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search size={20} className="absolute left-3 top-3 text-[#64748b]" />
            <input
              type="text"
              placeholder="Search tactics, techniques, or procedures..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#00d9ff]/30 bg-[#1e293b]/50 hover:border-[#00d9ff]/50 focus:border-[#00d9ff] focus:ring-1 focus:ring-[#00d9ff]/20 transition-all text-white placeholder:text-[#64748b]"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 sm:px-6 lg:px-8 py-12">
        {filteredData.length === 0 ? (
          <div className="text-center py-16">
            <Shield size={48} className="mx-auto mb-4 text-[#64748b]/40" />
            <p className="text-[#94a3b8] text-lg">No results found for &quot;{searchQuery}&quot;</p>
            <p className="text-sm text-[#64748b] mt-2">Try adjusting your search terms</p>
          </div>
        ) : (
          <div className="overflow-x-auto pb-8">
            <div className="flex gap-4 min-w-max">
              {filteredData.map((tactic) => (
                <div
                  key={tactic.id}
                  className="flex-shrink-0 w-64 border border-[#00d9ff]/20 rounded-lg bg-[#1e293b]/40 backdrop-blur-sm overflow-hidden hover:border-[#00d9ff]/40 transition-colors"
                  style={{
                    borderTopColor: tactic.color,
                    borderTopWidth: '3px'
                  }}
                >
                  {/* Tactic Header */}
                  <div
                    className="px-4 py-4 text-white font-semibold text-sm border-b border-[#00d9ff]/20"
                    style={{ backgroundColor: `${tactic.color}15` }}
                  >
                    <div className="font-bold text-base mb-1">{tactic.name}</div>
                    <div className="text-xs text-[#94a3b8]">{tactic.techniques.length} techniques</div>
                  </div>

                  {/* Techniques */}
                  <div className="divide-y divide-[#00d9ff]/10 max-h-[600px] overflow-y-auto">
                    {tactic.techniques.map((technique) => (
                      <div key={technique.id} className="p-3">
                        {/* Technique Button */}
                        <button
                          onClick={() => toggleTechnique(technique.id)}
                          className="w-full text-left flex items-start gap-2 group"
                        >
                          <ChevronDown
                            size={16}
                            className={`mt-0.5 text-[#00d9ff] flex-shrink-0 transition-transform ${
                              expandedTechniques.has(technique.id) ? 'rotate-180' : ''
                            }`}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-semibold text-white group-hover:text-[#00ff88] transition-colors line-clamp-2">
                              {technique.name}
                            </div>
                            <div className="text-xs text-[#64748b] mt-0.5">{technique.code}</div>
                          </div>
                        </button>

                        {/* Procedures (Expanded) */}
                        {expandedTechniques.has(technique.id) && (
                          <div className="mt-3 ml-6 space-y-2 border-l border-[#00d9ff]/20 pl-3">
                            {technique.procedures.map((proc, idx) => (
                              <div key={idx} className="text-xs">
                                <div className="text-[#00ff88] font-semibold">{proc.title}</div>
                                <div className="text-[#94a3b8] mt-0.5">{proc.description}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#00d9ff]/20 bg-[#0f172a]/50 backdrop-blur-sm mt-20">
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-white mb-2">Framework</h3>
              <p className="text-sm text-[#94a3b8]">
                Interactive MITRE ATT&CK framework visualization showing attack tactics, techniques, and procedures across the entire kill chain.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">Tactics Covered</h3>
              <p className="text-sm text-[#94a3b8]">{filteredData.length} tactics with detailed techniques and procedures</p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">Usage</h3>
              <p className="text-sm text-[#94a3b8]">Use the search bar to find specific techniques or click on any technique to see detailed procedures</p>
            </div>
          </div>
          <div className="border-t border-[#00d9ff]/20 pt-6 text-center text-xs text-[#64748b]">
            <p>MITRE ATT&CK Framework &copy; 2024 — Cybersecurity Attack Lifecycle Visualization</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
