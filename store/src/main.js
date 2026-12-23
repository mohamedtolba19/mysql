
import { PORT } from "./config/config.js";
import { pool } from "./DB/dbConnection.js";
import { handleGlobalErr } from "./middelware/globalErrorHandling.js";
import { handleNotFoundErr } from "./middelware/NotfoundHandling.js";


import express  from "express";
import { productRouter } from "./module/product/product.controller.js";
import { supplierRouter } from "./module/supplier/supplier.controller.js";
import { saleRouter } from "./module/sale/sale.controller.js";
import { modificationRouter } from "./module/dbModification/dbModification.controller.js";
import { retrieveDataRouter } from "./module/retrieveData/retrieveData.controller.js";
const server = express();
server.use(express.json())
const bootstrap = async ()=>{

    try {
        await pool.query("SELECT 1 + 1 AS result");
        console.log("DB connected");
        server.listen(PORT , (req,res)=>{
            console.log(`app is running on port ${PORT}`)

        })

        
    } catch (error) {
        console.log("DB failed");
        console.log(error)
        
    }

}

bootstrap()


server.use("/product" , productRouter)
server.use("/supplier" , supplierRouter)
server.use("/sale" , saleRouter)
server.use("/modify" , modificationRouter)
server.use("/retrieve" , retrieveDataRouter)

server.all("{/*dummy}" , handleNotFoundErr)
server.use(handleGlobalErr)





