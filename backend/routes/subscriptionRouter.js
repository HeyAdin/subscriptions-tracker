import { Router } from "express";
import { authorizeUser } from "../middleware/authorizationMiddleware.js";
import mongoose from "mongoose";
import { subscriptionInput } from "../types/subscriptions.js";
import Subscription from "../models/subscriptionModels.js";
const router = Router();

router.get('/', authorizeUser, (req, res) => {
    const userId = req.user._id;

    res.json({ msg: "Get all subscription" });
});
router.get('/:id', (req, res) => {
    res.json({ msg: "Get subscription details" });
});

router.post('/', authorizeUser, async (req, res ,next) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const { name, price, currency, frequency, category, paymentMethod, startDate, status } = req.body;
        const user_id = req.user._id;
        console.log(req.body);
        const validateInput = subscriptionInput.safeParse({ name, price, currency, frequency, category, paymentMethod, startDate, status });
        if (!validateInput.success) {
            console.log(validateInput);
            const error = new Error(validateInput.error.issues[0].message);
            throw error;
            return;
        }
        const newSubscription = await Subscription.create([{
            name,
            price,
            currency,
            frequency,
            category,
            paymentMethod,
            startDate,
            status,
            user: user_id
        }], { session });
        await session.commitTransaction();
        session.endSession();
        res.status(200).json({
            success: true,
            message: "subscription added successful",
            data: newSubscription[0]
        })
    }
    catch (e) {
        await session.abortTransaction();
        session.endSession();
        next(e);
    }
});

router.put('/:id', (req, res) => {
    res.json({ msg: "Update Subscription" });
});

router.delete('/:id', (req, res) => {
    res.json({ msg: "Delete subscription" });
});

router.get('/user/:id', (req, res) => {
    res.json({ msg: "Get all user subscription" });
});

router.put('/:id/cancel', (req, res) => {
    res.json({ msg: "Cancel user subscription" });
});

router.get('/upcoming-renewals', (req, res) => {
    res.json({ msg: "Get upcoming renewal" });
});

export default router;