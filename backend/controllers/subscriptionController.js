import Subscription from "../models/subscriptionModels.js"

export const getAllSubscription = async(req,res,next)=>{
    try{
        const allSubs = await Subscription.find({});
        if(!allSubs){
            const error = new Error('no subscription found');
            error.statusCode = 404;
            throw error
        }
        res.status(200).json({
            success: true,
            msg : "all subscription",
            data : allSubs
        });
    }
    catch(error){
        next(error)
    }
}

export const createSubscription = async(req,res,next)=>{
    try{
        const subscription = await Subscription.create({
            ...req.body,
            user:req.user._id
        });
        res.status(201).json({success:true,data:subscription});
    }
    catch(error){
        next(error);
    }
}

export const getUserSubscription = async(req,res,next)=>{
    try{
        if(req.user.id !== req.params.id){
            const error = new Error('you dont have access to this account information');
            error.statusCode = 401;
            throw error;
        }
        const userSubscriptions = await Subscription.find({user:req.params.id});
        if(!userSubscriptions){
            const error = new Error('No subscription found');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({success:true,data:userSubscriptions});
    }
    catch(error){
        next(error);
    }
}

export const getSubscriptionDetail = async(req,res,next)=>{
    try{
        const subscriptionDetails = await Subscription.findOne({_id:req.params.id});
        if(!subscriptionDetails){
            const error = new Error('subscription not found');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({
            success: true,
            message : "subscription found",
            data : subscriptionDetails,
        })
    }
    catch(error){
        next(error);
    }
}