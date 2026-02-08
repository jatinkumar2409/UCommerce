import express from "express";
import Product from "../models/Product.js";

 const loadProductRouter = express.Router();

loadProductRouter.get("/load_products" , async (req , res) =>{
    const userId = req.headers["userid"];
    try{
    if(!userId){
        res.status(401).json({
            success : false , data : "No user found in headers"
        })
        return
    }
      const products = await Product.find({userId : userId});
      res.status(200).json(products);
   }catch(e){
    res.status(500).json({
        success : false , data : e
    })
   }

})
export default loadProductRouter;