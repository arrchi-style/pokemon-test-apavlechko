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

      // Business logic check (do such Pokemon exist in the database) Перевірка бізнес-логіки (чи існують такі покемони в базі)
      if (teamA.length === 0 || teamB.length === 0) {
        throw new AppError('Could not find Pokémon for one or both teams.', 404);
      }

      // Running the simulation
      const result = await BattleService.simulateTeamBattle(teamA, teamB);
      
      res.status(200).json(result);
    } catch (error) {
      next(error); // Global Error Handler
    }
  }
}