import express from "express";
import Product from "../models/Product.js";

const updateQuantityRouter = express.Router();

updateQuantityRouter.patch("/update_quantity" , async (req , res)=>{
    console.log(req.body);
    const {userId , productId , quantity} = req.body;
    if(!userId || !quantity || typeof quantity != "number" || quantity <= 0){
        return res.status(401).json({
            success : false , data : "Invalid or missing values"
        })
    }
    try{
    const result = await Product.updateOne({
        userId : userId , productId : productId
    } , {
        $set : {quantity}
    })
    if (result.matchedCount === 0) {
            return res.status(404).json({ success: false, data: "Product not found" });
        }

        return res.status(200).json({ success: true, data: "Quantity updated" });
    }
    catch(e){
        return res.status(500).json({
            success : false , data : e
        })
    }
})

export default  updateQuantityRouter;