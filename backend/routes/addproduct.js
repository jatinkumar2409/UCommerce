import express from "express";
import Product from "../models/Product.js";
import { validateAddProduct } from "../middlewares/validateaddproduct.js";
const addOrUpdateProductRouter = express.Router();
addOrUpdateProductRouter.post("/add_product" , validateAddProduct , async(req , res) =>{
    let product = req.body;
    try{
       const updatedProduct = await Product.findOneAndUpdate({
        userId : product.userId , productId : product.productId
       } , {
        $inc : {quantity : product.quantity} ,
        $setOnInsert : { title : product.title , price : product.price , userId : product.userId , image : product.image}
       } , {
        upsert : true , new : true
       });
       res.status(200).json(updatedProduct)
    }
    catch(e){
        res.status(500).json({
            success : false , data : e
        })
    }
})
export default addOrUpdateProductRouter;
