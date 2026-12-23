import {Router} from "express" ;
import { createSupplier, deleteSupplier, getSuppliers, updateSupplier } from "./supplier.service.js";
export const supplierRouter = Router();


supplierRouter.post("/create" , createSupplier)
supplierRouter.get("/get-suppliers" , getSuppliers)
supplierRouter.patch("/update/:supplierId" , updateSupplier)
supplierRouter.delete("/delete/:supplierId" , deleteSupplier)
