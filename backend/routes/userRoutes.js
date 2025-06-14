import { Router } from "express";
import { getUser, getUsers } from "../controllers/userController.js";
import { authorizeUser } from "../middleware/authorizationMiddleware.js";
const router = Router();

router.get('/',authorizeUser,getUsers);

router.get('/:id',authorizeUser,getUser);

router.post('/',(req,res)=>{
    res.json({msg:"Create new user"});
});

router.put('/:id',(req,res)=>{
    res.json({msg:"Update users"});
});

router.delete('/',(req,res)=>{
    res.json({msg:"Delete users"});
});

export default router;