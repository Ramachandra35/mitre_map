'use client';

import React, { useState } from 'react';
import { ChevronDown, Target } from 'lucide-react';
import { Tactic } from '@/lib/attack-data';
import TechniqueCard from './technique-card';

interface TacticCardProps {
  tactic: Tactic;
}

export default function TacticCard({ tactic }: TacticCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="group">
      <button
        onClick={() => setExpanded(!expanded)}
        className="tactic-node glow-primary w-full text-left"
        style={{
          borderColor: `${tactic.color}40`,
          backgroundColor: `${tactic.color}08`
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <Target
              size={20}
              className="mt-0.5 flex-shrink-0"
              style={{ color: tactic.color }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-base" style={{ color: tactic.color }}>
                  {tactic.name}
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-secondary/30 text-muted-foreground">
                  {tactic.code}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{tactic.description}</p>
            </div>
          </div>
          <ChevronDown
            size={20}
            className="flex-shrink-0 mt-0.5 transition-transform duration-300"
            style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
          />
        </div>
      </button>

      {expanded && (
        <div className="mt-2 ml-6 space-y-2 border-l-2 pl-4" style={{ borderColor: `${tactic.color}30` }}>
          {tactic.techniques.map((technique) => (
            <TechniqueCard key={technique.id} technique={technique} tacticColor={tactic.color} />
          ))}
        </div>
      )}
    </div>
  );
}
