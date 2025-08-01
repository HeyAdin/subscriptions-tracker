import mongoose from "mongoose"
import User from '../models/userModel.js'
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";
import zod, { ZodError } from 'zod';
import { userInput } from "../types/user.js";

import { JWT_EXPIRES, JWT_SECRET } from "../config/env.js";

export const signup = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const { email, firstName,lastName, password } = req.body;
        const validateInput = userInput.safeParse({firstName,lastName,email, password});
        if(!validateInput.success){
            const error = new Error(validateInput.error.issues[0].message);
            error.statusCode = 400;
            throw error;
            return;
        }
        const userExists = await User.findOne({ email });
        if (userExists) {
            const error = new Error('User already exists, Please sign in');
            error.statusCode = 409;
            throw error;
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUsers = await User.create([{ firstName,lastName, email, password: hashedPassword }], { session });
        const token = jwt.sign({ userId: newUsers[0]._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES })
        await session.commitTransaction();
        session.endSession();
        res.status(200).json({
            success: true,
            message: 'User created successfully',
            data: {
                token,
                user: newUsers[0]
            }
        });
    }
    catch (e) {
        await session.abortTransaction();
        session.endSession();
        next(e);
    }
}

export const signin = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }
        const validatePassword = await bcrypt.compare(password,user.password);
        if(!validatePassword){
            const error = new Error('password is invalid');
            error.statusCode = 401;
            throw error;
        }
        const token = jwt.sign({userId : user._id},JWT_SECRET,{expiresIn:JWT_EXPIRES});

        res.status(200).json({
            success:true,
            message:'User sign in successfully',
            data:{
                token,
                user
            }
        });
    }
    catch(error){
        next(error);
    }
}

export const signout = async (req, res, next) => {
    try {

    }
    catch (error) {
        next(error);
    }
}