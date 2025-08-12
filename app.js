
import express from 'express';
import mocksRouter from './routes/mocks.router.js';
import usersRouter from './src/routes/usersRouter.js'
import petsRouter from './src/routes/petsRouter.js'

const app = express();
app.use(express.json());

app.use('/api/mocks', mocksRouter);
app.use('api/users',usersRouter);
app.use('api/pets', petsRouter);

export default app;
