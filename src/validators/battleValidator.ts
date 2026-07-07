import { z } from 'zod';

export const battleSchema = z.object({
  body: z.object({
    teamAIds: z
      .array(
        z.number({ message: 'Each item in teamAIds must be a number' })
      )
      .min(1, 'teamAIds cannot be empty'),

    teamBIds: z
      .array(
        z.number({ message: 'Each item in teamBIds must be a number' })
      )
      .min(1, 'teamBIds cannot be empty'),
  })
});

export type BattleInput = z.infer<typeof battleSchema>;