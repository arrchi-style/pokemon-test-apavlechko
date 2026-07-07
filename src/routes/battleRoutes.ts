import { Router } from 'express';
import { BattleController } from '../controllers/BattleController.js';

const router = Router();

// Route for battle
router.post('/battle', BattleController.fight);

export default router;