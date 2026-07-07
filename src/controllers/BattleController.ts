import type { Request, Response } from 'express';
import { Pokemon } from '../models/Pokemon.js';
import { BattleService } from '../services/BattleService.js';

export class BattleController {
  public static async fight(req: Request, res: Response): Promise<void> {
    try {
      const { teamAIds, teamBIds } = req.body;

      // 1. Validation of input data
      if (!Array.isArray(teamAIds) || !Array.isArray(teamBIds) || teamAIds.length === 0 || teamBIds.length === 0) {
        res.status(400).json({ error: 'Both teamAIds and teamBIds must be non-empty arrays.' });
        return;
      }

      // Search pokemons in MongoDB
      const teamA = await Pokemon.find({ id: { $in: teamAIds } });
      const teamB = await Pokemon.find({ id: { $in: teamBIds } });

      if (teamA.length === 0 || teamB.length === 0) {
        res.status(404).json({ error: 'Could not find Pokémon for one or both teams.' });
        return;
      }

      const result = await BattleService.simulateTeamBattle(teamA, teamB);

      res.status(200).json(result);
    } catch (error) {
      console.error('Team battle error:', error);
      res.status(500).json({ error: 'An internal server error occurred.' });
    }
  }
}