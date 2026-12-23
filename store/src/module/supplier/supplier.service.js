import { pool } from "../../DB/dbConnection.js";

export async function createSupplier(req,res){

    const {supplierName , contactNumber} = req.body ;


    const insertQuery = ` 
    INSERT INTO suppliers (name , contact_number)
    VALUES(?,?)
    `
   const [insertResult] = await pool.execute(insertQuery , [supplierName, contactNumber])
    res.status(201).json({msg:"created" , insertResult})

}
export async function getSuppliers(req,res){



    const searchQuery = `
    SELECT * FROM suppliers 

    `

  const [searchResult] = await pool.execute(searchQuery)

  res.status(200).json({suppliers:searchResult})




    

}



export async function updateSupplier(req,res){

const {supplierId} = req.params 
const {supplierName,contactNumber} = req.body ;

    const updatequery = `
    UPDATE  suppliers
    SET name = ? , contact_number = ?
    WHERE id = ?

    `

  const [updateReslult] = await pool.execute(updatequery , [supplierName,contactNumber,supplierId]) ;
  !updateReslult.affectedRows?res.status(404).json({msg:"Invalid supplier ID"}):
    res.status(200).json({msg:"updated"})






    

}
export async function deleteSupplier(req,res){

const {supplierId} = req.params 


 const deletequery = `
  DELETE FROM products
  WHERE id  = ?

    `

  const [deleteResult] = await pool.execute(deletequery , [supplierId]) ;
  !deleteResult.affectedRows?res.status(404).json({msg:"Invalid supplier ID"}):
    res.status(200).json({msg:"deleted"})






    

}