
import { Router } from 'express';
import petModel from '../models/petModel.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const pets = await petModel.find().lean();
        res.json({ payload: pets });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
