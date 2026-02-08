import mongoose, { Schema } from "mongoose";
const productSchema = new Schema({
    productId : {
        type : Number, 
        required : true,
        unique : true 
    } ,
    title : String ,
    image : String ,
    price : Number ,
    quantity : Number ,
    userId : {
        type : String , required : true
    }
})

export default mongoose.model("Product" , productSchema)