import {Router} from 'express';
import { signup, updateUser,getUserByEmail,getUserById } from './users.service.js';

const router=Router();

router.post('/signup',async (req,res)=>{
    const result = await signup(req.body);
    return res.status(201).json({message:"User created successfully",data:result});
});

router.put('/:userid',async (req,res)=>{
    const result = await updateUser(req.params.userid, req.body);
    return res.status(200).json({message:"User updated successfully"});
})

router.get('/',async (req,res,next)=>
    {
      const result = await getUserByEmail(req.query.by_email);
      return res.status(200).json({message:"User retrieved successfully",data:result});
    })

router.get('/:userid',async (req,res,next)=>
    {
      const result = await getUserById(req.params.userid);
      return res.status(200).json({message:"User retrieved successfully",data:result});
    })


export default router;