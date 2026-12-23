import { Router } from "express";
import { createStoreManager, grantDeleteOnSales, retrieveSales, retriveTotalQunatity, revokeUpdate } from "./retrieveData.service.js";

export const retrieveDataRouter = Router() ;

retrieveDataRouter.get("/total-quantity/:productId" , retriveTotalQunatity)

retrieveDataRouter.get("/all-sales" , retrieveSales)
retrieveDataRouter.post("/create-admin" , createStoreManager)
retrieveDataRouter.post("/revoke-update" , revokeUpdate)
retrieveDataRouter.post("/grant-delete" , grantDeleteOnSales)
