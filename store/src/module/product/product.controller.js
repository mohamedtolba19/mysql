import {Router} from "express" ;
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "./product.service.js";
export const productRouter = Router();


productRouter.post("/create" , createProduct)
productRouter.get("/get-products" , getProducts)
productRouter.get("/get-products/:productId" , getProductById)
productRouter.patch("/update/:productId" , updateProduct)
productRouter.delete("/delete/:productId" , deleteProduct)