import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError.js';
import { Pokemon } from '../models/Pokemon.js';
import { BattleService } from '../services/BattleService.js';

export class BattleController {
  public static async fight(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { teamAIds, teamBIds } = req.body;

      // Database query
      const teamA = await Pokemon.find({ id: { $in: teamAIds } });
      const teamB = await Pokemon.find({ id: { $in: teamBIds } });

      // 1. Create sets to get unique IDs from the request
      const uniqueAIds = new Set(teamAIds);
      const uniqueBIds = new Set(teamBIds);

      // 2. Strict check: the number of found Pokémon must exactly match the number of unique requested IDs
      if (teamA.length !== uniqueAIds.size || teamB.length !== uniqueBIds.size) {
        throw new AppError('One or more provided Pokémon IDs were not found in the database.', 404);
      }

      // Running the simulation
      const result = await BattleService.simulateTeamBattle(teamA, teamB);
      
      res.status(200).json(result);
    } catch (error) {
      next(error); // Global Error Handler
    }
  }
}