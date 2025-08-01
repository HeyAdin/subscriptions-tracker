import express from 'express';
const app = express();
import { PORT } from './config/env.js';
import userRouter from './routes/userRoutes.js';
import authRouter from './routes/authRouter.js';
import subscriptionRouter from './routes/subscriptionRouter.js';
import connectToMongoDB from './database/db.js';
import errorMiddleware from './middleware/errorMiddleware.js';
// import arcjetMiddleware  from './middleware/arcjetMiddleware.js';
import cors from 'cors'
app.use(express.json(),cors());
app.use('/api/v1/users',userRouter);
app.use('/api/v1/auth',authRouter);
app.use('/api/v1/subscriptions',subscriptionRouter);
app.use(errorMiddleware);
// app.use(arcjetMiddleware)
app.listen(PORT,async()=>{
    console.log("Server is running on http://localhost:"+PORT);
    await connectToMongoDB();
})