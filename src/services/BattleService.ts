import { type IPokemon } from '../models/Pokemon.js';
import { type BattleRoundLog, type TeamBattleResult } from '../types/battle.js';

export class BattleService {
    
    public static async simulateTeamBattle(teamA: IPokemon[], teamB: IPokemon[]): Promise<TeamBattleResult> {
        const log: BattleRoundLog[] = [];
        
        const teamAState = teamA.map(p => ({ pokemon: p, currentHp: this.calculateMaxHp(p) }));
        const teamBState = teamB.map(p => ({ pokemon: p, currentHp: this.calculateMaxHp(p) }));

        let indexA = 0;
        let indexB = 0;
        let globalRound = 1;

        while (indexA < teamAState.length && indexB < teamBState.length) {
            const fighterA = teamAState[indexA];
            const fighterB = teamBState[indexB];

            if (!fighterA || !fighterB) {
                throw new Error('Battle simulation failed: One of the teams ran out of fighters unexpectedly.');
            }

            log.push({
                type: 'system',
                message: `--- Round ${globalRound}: ${fighterA.pokemon.name} vs ${fighterB.pokemon.name} ---`
            });

            const speedA = this.calculateSpeed(fighterA.pokemon);
            const speedB = this.calculateSpeed(fighterB.pokemon);

            let turn = speedA >= speedB ? 'A' : 'B';

            while (fighterA.currentHp > 0 && fighterB.currentHp > 0) {
                if (turn === 'A') {
                    const { damage, isCritical } = this.calculateDamage(fighterA.pokemon, fighterB.pokemon);
                    fighterB.currentHp = Math.max(0, fighterB.currentHp - damage);
                    
                    log.push({
                        type: 'attack',
                        attacker: fighterA.pokemon.name,
                        defender: fighterB.pokemon.name,
                        damageDealt: damage,
                        defenderHpRemaining: Math.round(fighterB.currentHp * 10) / 10,
                        isCritical
                    });
                    turn = 'B';
                } else {
                    const { damage, isCritical } = this.calculateDamage(fighterB.pokemon, fighterA.pokemon);
                    fighterA.currentHp = Math.max(0, fighterA.currentHp - damage);
                    
                    log.push({
                        type: 'attack',
                        attacker: fighterB.pokemon.name,
                        defender: fighterA.pokemon.name,
                        damageDealt: damage,
                        defenderHpRemaining: Math.round(fighterA.currentHp * 10) / 10,
                        isCritical
                    });
                    turn = 'A';
                }
            }

            if (fighterA.currentHp <= 0) {
                log.push({ type: 'system', message: `${fighterA.pokemon.name} fainted!` });
                indexA++;
            }
            if (fighterB.currentHp <= 0) {
                log.push({ type: 'system', message: `${fighterB.pokemon.name} fainted!` });
                indexB++;
            }

            globalRound++;
        }

        const winnerTeam = indexA < teamAState.length ? 'Team A' : 'Team B';
        const survivingPokemon = winnerTeam === 'Team A' 
            ? teamAState.slice(indexA).map(p => p.pokemon.name)
            : teamBState.slice(indexB).map(p => p.pokemon.name);

        return {
            winnerTeam,
            survivingPokemon,
            log
        };
    }

    /**
     * HP Calculation: The bigger and heavier a Pokémon is, the more HP it has.
     */
    private static calculateMaxHp(pokemon: IPokemon): number {
        const weight = parseFloat(pokemon.weight) || 10;
        const height = parseFloat(pokemon.height) || 1;
        // Base value 100 + size modifiers
        return Math.round(100 + weight * 0.5 + height * 2);
    }

    /**
     * Speed ​​Calculation: Smaller and rarer (lower spawn_chance) Pokémon are usually more agile.
     */
    private static calculateSpeed(pokemon: IPokemon): number {
        const weight = parseFloat(pokemon.weight) || 10;
        const spawnChance = pokemon.spawn_chance || 1;
        // Inverse weight dependence and basic randomness for uniqueness
        return Math.round((100 / (weight + 1)) + (10 / (spawnChance + 0.1)));
    }

    /**
     * Damage calculation taking into account Weaknesses and critical hit
     */
    private static calculateDamage(attacker: IPokemon, defender: IPokemon): { damage: number; isCritical: boolean } {
        // The basic attack depends on the average spawn (if the Pokemon is rare, it hits harder)
        const baseAttack = attacker.spawn_chance < 1 ? 25 : 15;

        // Type Advantage
        let multiplier = 1.0;

        // We check whether the attacker's types are among the defender's weaknesses
        attacker.type.forEach(type => {
            if (defender.weaknesses.includes(type)) {
                multiplier += 0.5; // +50% damage for each weakness
            }
        });

        // Critical Hit Chance (10%)
        const isCritical = Math.random() < 0.10;
        if (isCritical) {
            multiplier *= 1.5;
        }

        // Final calculation with a small random spread (+/- 15%)
        const randomFactor = 0.85 + Math.random() * 0.3;
        const finalDamage = Math.round(baseAttack * multiplier * randomFactor);

        return { damage: Math.max(1, finalDamage), isCritical };
    }
}