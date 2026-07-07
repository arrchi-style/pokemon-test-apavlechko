import type { Request, Response, NextFunction } from 'express';
import { Pokemon } from '../models/Pokemon.js';
import { BattleService } from '../services/BattleService.js';
import { AppError } from '../utils/AppError.js';

export class BattleController {
  public static async fight(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { teamAIds, teamBIds } = req.body;

      // 1. Validation of input data
      if (!Array.isArray(teamAIds) || !Array.isArray(teamBIds) || teamAIds.length === 0 || teamBIds.length === 0) {
        throw new AppError('Both teamAIds and teamBIds must be non-empty arrays.', 400);
      }

      // Search pokemons in MongoDB
      const teamA = await Pokemon.find({ id: { $in: teamAIds } });
      const teamB = await Pokemon.find({ id: { $in: teamBIds } });

      if (teamA.length === 0 || teamB.length === 0) {
        throw new AppError('Could not find Pokémon for one or both teams.', 404);
      }

      const result = await BattleService.simulateTeamBattle(teamA, teamB);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}