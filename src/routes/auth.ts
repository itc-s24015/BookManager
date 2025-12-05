import { Router } from 'express';
import passport from 'passport';
import { register, logout } from '../controllers/authController';

const router = Router();

router.post('/register', register);
router.post('/login', passport.authenticate('local'), (req, res) => res.json({ ok: true }));
router.post('/logout', logout);

export default router;