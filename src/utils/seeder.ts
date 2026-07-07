import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Pokemon } from '../models/Pokemon.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const seedPokemonData = async (): Promise<void> => {
  try {
    const count = await Pokemon.countDocuments();
    if (count > 0) {
      console.log('🌱 Database already seeded with Pokémon.');
      return;
    }

    const dataPath = path.join(__dirname, '../../data/pokemon.json');
    
    if (!fs.existsSync(dataPath)) {
      console.error(`Data file not found at: ${dataPath}`);
      return;
    }

    const rawData = fs.readFileSync(dataPath, 'utf-8');
    const parsedData = JSON.parse(rawData);

    const pokemons = parsedData.pokemon;

    if (!pokemons || !Array.isArray(pokemons)) {
      console.error('Invalid JSON structure: expected an array under "pokemon" key.');
      return;
    }

    await Pokemon.insertMany(pokemons);
    console.log(`Successfully seeded ${pokemons.length} Pokémon into the database!`);
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};