import { Tactic, Technique, Procedure } from './attack-data';

const COLORS = [
  '#6366f1', '#ec4899', '#f59e0b', '#f97316', '#ef4444',
  '#06b6d4', '#8b5cf6', '#dc2626', '#10b981', '#3b82f6'
];

export function parseAttackDataFromText(text: string): Tactic[] {
  const lines = text.split('\n').filter(line => line.trim());
  const tactics: Tactic[] = [];
  let currentTactic: Tactic | null = null;
  let currentTechnique: Technique | null = null;
  let colorIndex = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    
    // Skip empty lines and tree characters
    if (!trimmed || trimmed === '└──' || trimmed === '├──' || trimmed === '│') continue;

    // Remove tree characters
    const cleanLine = trimmed.replace(/^[│├└─\s]+/, '').trim();
    if (!cleanLine) continue;

    // Check if this is a tactic (has parentheses with code like "TA0043")
    const tacticMatch = cleanLine.match(/^(.+?)\s*\(([A-Z]+\d+)\)$/);
    if (tacticMatch) {
      // If we had a previous tactic, push it
      if (currentTactic) {
        tactics.push(currentTactic);
      }
      
      currentTactic = {
        id: tacticMatch[1].toLowerCase().replace(/\s+/g, '-'),
        name: tacticMatch[1],
        code: tacticMatch[2],
        description: `Techniques for ${tacticMatch[1]}`,
        color: COLORS[colorIndex % COLORS.length],
        techniques: []
      };
      colorIndex++;
      currentTechnique = null;
      continue;
    }

    // Check if this is a technique (starts with T followed by digits)
    const techniqueMatch = cleanLine.match(/^([T]\d+)\s*-\s*(.+)$/);
    if (techniqueMatch && currentTactic) {
      currentTechnique = {
        id: techniqueMatch[1].toLowerCase(),
        name: techniqueMatch[2],
        code: techniqueMatch[1],
        procedures: []
      };
      currentTactic.techniques.push(currentTechnique);
      continue;
    }

    // Otherwise, it's a procedure (description under a technique)
    if (currentTechnique && cleanLine && !cleanLine.startsWith('│')) {
      // Split title and description if they exist
      const parts = cleanLine.split(' - ');
      if (parts.length >= 1) {
        const procedure: Procedure = {
          title: parts[0].trim(),
          description: parts.length > 1 ? parts.slice(1).join(' - ').trim() : ''
        };
        currentTechnique.procedures.push(procedure);
      }
    }
  }

  // Push the last tactic
  if (currentTactic) {
    tactics.push(currentTactic);
  }

  return tactics.filter(t => t.techniques.length > 0);
}

export function parseAttackDataFromJSON(jsonText: string): Tactic[] {
  try {
    const data = JSON.parse(jsonText);
    
    if (Array.isArray(data)) {
      return data.map((item, index) => ({
        id: item.id || item.name?.toLowerCase().replace(/\s+/g, '-') || `tactic-${index}`,
        name: item.name || item.tactic || `Tactic ${index}`,
        code: item.code || item.id || `TA${String(index).padStart(4, '0')}`,
        description: item.description || '',
        color: item.color || COLORS[index % COLORS.length],
        techniques: Array.isArray(item.techniques) 
          ? item.techniques.map((tech: any, techIndex: number) => ({
              id: tech.id || tech.name?.toLowerCase().replace(/\s+/g, '-') || `tech-${techIndex}`,
              name: tech.name || `Technique ${techIndex}`,
              code: tech.code || `T${String(techIndex).padStart(4, '0')}`,
              procedures: Array.isArray(tech.procedures)
                ? tech.procedures.map((proc: any) => ({
                    title: proc.title || proc.name || 'Procedure',
                    description: proc.description || ''
                  }))
                : []
            }))
          : []
      }));
    }
    
    return [];
  } catch (error) {
    console.error('Error parsing JSON:', error);
    return [];
  }
}

export function parseAttackData(content: string): Tactic[] {
  // Try to detect format
  const trimmed = content.trim();
  
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return parseAttackDataFromJSON(content);
  }
  
  return parseAttackDataFromText(content);
}
