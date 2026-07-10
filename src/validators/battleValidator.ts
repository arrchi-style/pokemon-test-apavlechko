import { z } from 'zod';

export const battleSchema = z.object({
  body: z.object({
    teamAIds: z
      .array(z.number().int({ message: 'IDs must be integers' }).positive({ message: 'IDs must be positive numbers' }))
      .min(1, { message: 'Team A cannot be empty' })
      .max(6, { message: 'Team A cannot have more than 6 Pokémon' }),
      
    teamBIds: z
      .array(z.number().int({ message: 'IDs must be integers' }).positive({ message: 'IDs must be positive numbers' }))
      .min(1, { message: 'Team B cannot be empty' })
      .max(6, { message: 'Team B cannot have more than 6 Pokémon' }),
  }),
});