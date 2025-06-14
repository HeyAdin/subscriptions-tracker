import { Router } from "express";
import { signin, signout, signup } from "../controllers/authController.js";
const router = Router();

router.post('/sign-up',signup);

router.post('/sign-in',signin);

router.post('/sign-out',signout);

export default router;