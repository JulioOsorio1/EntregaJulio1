
import { Router } from 'express';
import userModel from '../models/userModel.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const users = await userModel.find().lean();
        res.json({ payload: users });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
