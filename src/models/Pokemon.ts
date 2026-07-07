import { Schema, model, Document } from 'mongoose';

// 1. Інтерфейс для TypeScript, який описує структуру Покемона
export interface IPokemon extends Document {
  id: number;
  num: string;
  name: string;
  img: string;
  type: string[];
  height: string;
  weight: string;
  candy: string;
  candy_count?: number;
  egg: string;
  spawn_chance: number;
  avg_spawns: number;
  spawn_time: string;
  multipliers: number[] | null;
  weaknesses: string[];
  next_evolution?: { num: string; name: string }[];
  prev_evolution?: { num: string; name: string }[];
}

// 2. Схема Mongoose для валідації та збереження в MongoDB
const PokemonSchema = new Schema<IPokemon>({
  id: { type: Number, required: true, unique: true },
  num: { type: String, required: true },
  name: { type: String, required: true },
  img: { type: String, required: true },
  type: { type: [String], required: true },
  height: { type: String, required: true },
  weight: { type: String, required: true },
  candy: { type: String, required: true },
  candy_count: { type: Number },
  egg: { type: String, required: true },
  spawn_chance: { type: Number, required: true },
  avg_spawns: { type: Number, required: true },
  spawn_time: { type: String, required: true },
  multipliers: { type: Schema.Types.Mixed, default: null }, // може бути масивом чисел або null
  weaknesses: { type: [String], required: true },
  next_evolution: [
    {
      num: { type: String },
      name: { type: String },
    },
  ],
  prev_evolution: [
    {
      num: { type: String },
      name: { type: String },
    },
  ],
});

// 3. Експорт моделі
export const Pokemon = model<IPokemon>('Pokemon', PokemonSchema);