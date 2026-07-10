import request from 'supertest';
import app from '../app.js';

describe('POST /api/battle', () => {

    it('should return 400 if teamBIds is empty', async () => {
        const res = await request(app)
            .post('/api/battle')
            .send({
                teamAIds: [1, 4, 7],
                teamBIds: []
            });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty('status', 'error');
        expect(res.body.message).toContain('Validation failed');
    });

    it('should return 200 and battle results for valid teams', async () => {
        const res = await request(app)
            .post('/api/battle')
            .send({
                teamAIds: [1, 2],
                teamBIds: [3, 4]
            });

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('winnerTeam');
        expect(res.body).toHaveProperty('log');
        expect(res.body).toHaveProperty('survivingPokemon');
        expect(Array.isArray(res.body.log)).toBe(true);
    });

    it('should return 400 if team contains more than 6 Pokémon', async () => {
        const res = await request(app)
            .post('/api/battle')
            .send({
                teamAIds: [1, 2, 3, 4, 5, 6, 7], // 7 pockemons — to much
                teamBIds: [8, 9]
            });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty('status', 'error');
        expect(res.body.message).toContain('more than 6 Pokémon');
    });

    it('should return 400 if IDs are negative or decimal numbers', async () => {
        const res = await request(app)
            .post('/api/battle')
            .send({
                teamAIds: [-1, 2.5], // Incorect IDs
                teamBIds: [3, 4]
            });

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty('status', 'error');
        expect(res.body.message).toContain('Validation failed');
    });
});