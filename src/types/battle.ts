// 1. Log for a specific step/attack within a duel
export interface BattleAttackLog {
    type: 'attack';
    attacker: string;
    defender: string;
    damageDealt: number;
    defenderHpRemaining: number;
    isCritical: boolean;
}

// 2. Log for system messages (start of round, death of Pokemon, etc.)
export interface BattleSystemLog {
    type: 'system';
    message: string;
}

// 3. The general log type that we will use in the array
export type BattleRoundLog = BattleAttackLog | BattleSystemLog;

// 4. Updated team fight result
export interface TeamBattleResult {
    winnerTeam: 'Team A' | 'Team B';
    survivingPokemon: string[];
    log: BattleRoundLog[];
}