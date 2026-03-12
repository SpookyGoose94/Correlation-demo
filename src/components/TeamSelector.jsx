import { useState } from 'react';
import { Users, ChevronDown } from 'lucide-react';
import { Badge } from './ui/badge';

export default function TeamSelector({ teams, onTeamChange }) {
  const [selectedTeam, setSelectedTeam] = useState(teams.find(t => t.isDefault) || teams[0]);
  const [isOpen, setIsOpen] = useState(false);

  const handleTeamSelect = (team) => {
    setSelectedTeam(team);
    setIsOpen(false);
    if (onTeamChange) {
      onTeamChange(team);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-background-secondary border border-border rounded-lg hover:border-border-hover transition-colors"
      >
        <Users className="w-4 h-4 text-text-muted" />
        <span className="text-sm font-medium text-text-primary">{selectedTeam.name}</span>
        <ChevronDown className={`w-4 h-4 text-text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute top-full left-0 mt-2 w-64 bg-background-secondary border border-border rounded-lg shadow-lg z-50">
            <div className="p-2 space-y-1">
              {teams.map((team) => (
                <button
                  key={team.id}
                  onClick={() => handleTeamSelect(team)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                    selectedTeam.id === team.id
                      ? 'bg-accent-blue/10 text-accent-blue'
                      : 'text-text-primary hover:bg-background-tertiary'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{team.name}</span>
                    {selectedTeam.id === team.id && (
                      <Badge variant="info" className="text-[10px]">Selected</Badge>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
