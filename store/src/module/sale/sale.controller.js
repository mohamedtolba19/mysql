import {Router} from "express" ;
import { createSale, getproductSales, getSales } from "./sale.service.js";

export const saleRouter = Router();


saleRouter.post("/create" , createSale)
saleRouter.get("/get-sales" , getSales)
saleRouter.get("/get-product-sales/:productId" , getproductSales)

