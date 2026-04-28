import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// In-memory profile store keyed by userId
const profiles = new Map();

router.get('/', requireAuth, (req, res) => {
  const profile = profiles.get(req.user.id) || { userId: req.user.id, preferences: {}, history: [] };
  res.json(profile);
});

router.put('/', requireAuth, (req, res) => {
  const current = profiles.get(req.user.id) || { userId: req.user.id, preferences: {}, history: [] };
  const updated = { ...current, ...req.body, userId: req.user.id };
  profiles.set(req.user.id, updated);
  res.json(updated);
});

export default router;




