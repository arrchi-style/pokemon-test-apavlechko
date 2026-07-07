import { Router } from 'express';
import { BattleController } from '../controllers/BattleController.js';
import { validate } from '../middlewares/validate.js';
import { battleSchema } from '../validators/battleValidator.js';

const router = Router();

// Route for battle
router.post('/battle', validate(battleSchema), BattleController.fight);

export default router;