import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, async (req, res) => {
  const { message } = req.body || {};
  // Placeholder echo with Ayurvedic-flavored response
  res.json({
    reply: `I hear you. For balance, consider warm herbal tea. You said: "${message || ''}"`
  });
});

export default router;




