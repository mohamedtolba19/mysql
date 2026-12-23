import { pool } from "../../DB/dbConnection.js";

export async function createSale(req,res){

    const {quantitySold , saleDate , productId} = req.body ;

     const searchQuery = `
    SELECT * FROM products 
    WHERE id = ?
    `
      const [searchResult] = await pool.execute(searchQuery , [productId])

  if(!searchResult.length){
    res.status(404).json({msg:"Invalid product ID"})
    return
  }


    const insertQuery = ` 
    INSERT INTO sales (quantity_sold , sale_date , product_id)
    VALUES(?,? , ?)
    `
   const [insertResult] = await pool.execute(insertQuery , [quantitySold,saleDate,productId])
    res.status(201).json({msg:"created" , insertResult})

}
export async function getSales(req,res){



    const searchQuery = `
    SELECT * FROM sales 

    `

  const [searchResult] = await pool.execute(searchQuery)

  res.status(200).json({sales:searchResult})




    

}
export async function getproductSales(req,res){


const {productId} = req.params
    const searchQuery = `
    SELECT s.id as saleId , s.quantity_sold , s.sale_date , p.id as productId , p.name , p.Stock_quantity , p.supplier_id FROM sales as s
    JOIN products as p
    ON s.product_id  = p.id
    WHERE s.product_id = ?

    `

  const [searchResult] = await pool.execute(searchQuery , [productId])

  res.status(200).json({sales:searchResult})




    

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