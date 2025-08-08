import zod from 'zod';

export const subscriptionInput = zod.object({
    name : zod.string().min(1).max(50), 
    price : zod.string().min(1).max(10), 
    currency : zod.string(), 
    frequency : zod.string().min(3).max(20), 
    category : zod.string().min(2).max(20), 
    paymenMethod: zod.string().min(2).max(20), 
    startDate:zod.date().max(new Date(), { error: "Too young!" }),
    status : zod.string()
});