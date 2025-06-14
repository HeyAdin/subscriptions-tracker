import { Router } from "express";
const router = Router();

router.get('/',(req,res)=>{
    res.json({msg:"Get all subscription"});
});
router.get('/:id',(req,res)=>{
    res.json({msg:"Get subscription details"});
});

router.post('/',(req,res)=>{
    res.json({msg:"Create subscription"});
});

router.put('/:id',(req,res)=>{
    res.json({msg:"Update Subscription"});
});

router.delete('/:id',(req,res)=>{
    res.json({msg:"Delete subscription"});
});

router.get('/user/:id',(req,res)=>{
    res.json({msg:"Get all user subscription"});
});

router.put('/:id/cancel',(req,res)=>{
    res.json({msg:"Cancel user subscription"});
});

router.get('/upcoming-renewals',(req,res)=>{
    res.json({msg:"Get upcoming renewal"});
});

export default router;