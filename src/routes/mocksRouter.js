
import { Router } from 'express';
import { generateUsers, generatePets } from '../utils/mocking.js';
import userModel from '../models/userModel.js';
import petModel from '../models/petModel.js'

const router = Router();

router.get('/mockingpets', (req, res) => {
    const count = Number(req.query.count) || 10;
    const pets = generatePets(count);
    res.json({ payload: pets });
});

router.get('/mockingusers', async (req, res) => {
    try {
        const count = Number(req.query.count) || 50;
        const users = await generateUsers(count);
        res.json({ payload: users });
    } catch (err) {
        res.status(500).json({ message: 'error para geenerar usuarios' });
    }
});
//---
router.post('/generateData', async (req, res) => {
    try {
        const usersCount = Number(req.body.users);
        const petsCount = Number(req.body.pets);

        if (usersCount < 0 || petsCount < 0) {
            return res.status(400).json({ message: 'parametros invalidos' });
        }

        const usersData = usersCount > 0 ? await generateUsers(usersCount) : [];
        const petsData = petsCount > 0 ? generatePets(petsCount) : [];

        const results = await Promise.all([
            
            usersData.length ? userModel.insertMany(usersData) : [],
            petsData.length ? petModel.insertMany(petsData) : []
        ]);

        res.json({
            message: `Insertado ${results[0].length} usuarios y ${results[1].length} mascotas.`,
            inserted: {
                users: results[0].length,
                pets: results[1].length
            }
        });
    } catch (err) {
        res.status(500).json({ message: 'error' });
    }
});

export default router;
