export const validateAddProduct = (req ,res , next) =>{
    const { userId, productId, title, price, quantity , image } = req.body;
    console.log("the req body is ", req.body)
    if(!userId || !productId || !title || !price || !quantity || !image){
        return res.status(400).json({
           success : false , data : "Missing or invalid fields"
        })
    }
    if (typeof quantity !== "number" || quantity <= 0){
          return res.status(400).json({
           success : false , data : "Quantity should be positive"
        })
    }
    next();
}