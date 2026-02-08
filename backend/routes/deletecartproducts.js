import express from "express";
import Product from "../models/Product.js";

const deleteCartProducts = express.Router();

 deleteCartProducts.delete("/delete_product/:productId"  , async (req , res) =>{
   const userId = req.headers["userid"];
   const {productId} = req.params;
   if(!userId){
    return res.status(401).json({
        success : false ,
        data : "userId not found"
    })
   }
    try{
       const deletedProduct = await Product.findOneAndDelete({
        productId : productId , 
        userId : userId
       });
       if(!deletedProduct){
        return res.status(500).json({
            success : false , data : "No product found"
        })
       }
       return res.status(200).json({
        success : true , data : "Product deleted successfully"
       })
    }
    catch(e){
        console.log(e)
        return res.status(500).json({
            success : false , data : e
        })
    }

})


 deleteCartProducts.delete("/clear_cart" , async (req , res)=>{
    const userId = req.headers["userid"];
    if(!userId){
        return res.status(401).json({
            success : false , data : "No userId found"
        })
    }
    try{
        console.log("user id is " , userId);
    await Product.deleteMany({userId : userId});
     return res.json({
        success : true , data : "Cart cleared successfully"
     })
    }catch(e){
        console.log(e)
        return res.json({
            success : false , data : e
        })
    }
})
export default deleteCartProducts;