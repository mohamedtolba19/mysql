import { Router } from "express";
import { addCategory, addNotNull, addProducts, addSale, addSupplier, changeContactNumber, changePrice, deleteSpecificProduct, removeCategory } from "./dbModification.service.js";
export const modificationRouter = Router() ;

modificationRouter.post("/add" , addCategory)
modificationRouter.delete("/delete" , removeCategory)
modificationRouter.patch("/change-number" , changeContactNumber)
modificationRouter.patch("/add-notnull" , addNotNull)
modificationRouter.post("/add-supplier" , addSupplier)
modificationRouter.post("/add-products" , addProducts)
modificationRouter.post("/add-sale" , addSale)
modificationRouter.post("/change-product-price/:productId" , changePrice)
modificationRouter.delete("/delete-specific-product/:productId" , deleteSpecificProduct)