import zod from 'zod';

export const userInput = zod.object({
    fristName: zod.string().max(20).optional(),
    lastName: zod.string().max(20).optional(),
    email : zod.email(),
    password : zod.string().min(6)
})
