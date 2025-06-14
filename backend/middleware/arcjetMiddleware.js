import aj from "../config/arcjet.js";

export const arcjetMiddleware = async (req,res,next)=>{
    try{
        const decison = await aj.protect(req);
        if(decison.isDenied){
            if(decison.reason.isRateLimit()){
                return res.status(429).json({error:"Rate limit exceeded"});
            }
            if(decison.reason.isBot()){
                return res.status(429).json({error:"Bot detected"});
            }
            return res.status(403).json({error : "Access denied"});
        }
        next();
    }
    catch(error){
        next(error);
    }
}