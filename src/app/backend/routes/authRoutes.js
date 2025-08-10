const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const User = require('../mongoDB/dbUsers');


const router=express.Router()
const secret = process.env.JWT_SECRET;
const expiresIn = process.env.JWT_EXPIRES_IN;


router.post('/signUp',async (req,res)=>{
    const {password,email,userName}=req.body
    if(!password || !email || !userName) return res.status(400).json({message:'fill all blanks'})
    try{
        const userMailExists=await User.findOne({email})
        
        if(userMailExists) return res.status(409).json({message:"user already exists"})
        const hashedPassword=await bcrypt.hash(password,10)
        const newUser=new User({userName,email,password:hashedPassword})
        await newUser.save()
       
        res.status(201).json({message:'user created'})
    }
    catch (error) {
        if (error.response) {
        console.error('Signup error:', error)
        res.status(500).json({message:'Server error'})
    }
  }

})

router.post('/login',async(req,res)=>{
    const {password,email}=req.body
    if(!password || !email) return res.status(400).json({message:'fill all blanks'})
    try{
        const user=await User.findOne({email})
        if (!user)return res.status(404).json({message:'User not found'})
        
        const validPassword= await bcrypt.compare(password,user.password)
        if(!validPassword) return res.status(401).json({message:'invalid password'})

        const jwtToken=jwt.sign({id:user._id},secret,{expiresIn})
        res.status(200).json({token:jwtToken,userName:user.userName})
    }
    catch(error){
        res.status(500).json({ message:'Server error' });
    }
})



module.exports=router