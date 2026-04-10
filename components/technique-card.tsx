'use client';

import React, { useState } from 'react';
import { ChevronDown, Zap } from 'lucide-react';
import { Technique } from '@/lib/attack-data';

interface TechniqueCardProps {
  technique: Technique;
  tacticColor: string;
}

export default function TechniqueCard({ technique, tacticColor }: TechniqueCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="group">
      <button
        onClick={() => setExpanded(!expanded)}
        className="technique-node w-full text-left"
        style={{
          borderColor: `${tacticColor}40`,
          backgroundColor: `${tacticColor}04`
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 flex-1 min-w-0">
            <Zap
              size={16}
              className="mt-0.5 flex-shrink-0"
              style={{ color: tacticColor }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-sm truncate">{technique.name}</span>
                <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-secondary/30 text-muted-foreground whitespace-nowrap">
                  {technique.code}
                </span>
              </div>
            </div>
          </div>
          <ChevronDown
            size={16}
            className="flex-shrink-0 mt-0.5 transition-transform duration-300"
            style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
          />
        </div>
      </button>

      {expanded && (
        <div className="mt-2 ml-4 space-y-1 border-l-2 pl-3" style={{ borderColor: `${tacticColor}20` }}>
          {technique.procedures.map((procedure, idx) => (
            <div key={idx} className="procedure-item">
              <p className="font-medium text-xs uppercase tracking-wide" style={{ color: tacticColor }}>
                {procedure.title}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{procedure.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
