import express from "express";
import { connectToDb } from "./mongoose/db.js";
import loadProductRouter from "./routes/loadproducts.js";
import addOrUpdateProductRouter from "./routes/addproduct.js";
import deleteCartProducts from "./routes/deletecartproducts.js"
import cors from "cors";
import updateQuantityRouter from "./routes/updatequantity.js";
const app = express()
const PORT = process.env.PORT || 3001;


connectToDb();
app.use(express.json());
app.use(cors());
app.use("/" , loadProductRouter)
app.use("/" , addOrUpdateProductRouter)
app.use("/" , deleteCartProducts)
app.use("/" , updateQuantityRouter)
app.get('/', (req, res) => {
  res.json({
    message : "Hello World"
  })
})
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on ${PORT}`);
});