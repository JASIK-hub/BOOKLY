const jwt=require('jsonwebtoken')
const secret = process.env.JWT_SECRET;
const authentication=(req,res,next)=>{
    const token=req.headers.authorization.slice(7,)
    if(!token) return res.status(401).json({message:'User not authenticated'})
    try{
        const tokenInfo=jwt.verify(token,secret)
        req.user=tokenInfo
        next()
    }
    catch(error){
        console.log(error)
        return res.status(401).json({message:'invalid token'})
    }
}
module.exports=authentication