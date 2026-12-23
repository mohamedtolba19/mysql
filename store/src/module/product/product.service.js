import { pool } from "../../DB/dbConnection.js";

export async function createProduct(req,res){

    const {productName , stockQuantity, supplierId} = req.body ;

    const searchQuery = `
    SELECT * FROM suppliers 
    WHERE id = ?
    `

  const [searchResult] = await pool.execute(searchQuery , [supplierId])

  if(!searchResult.length){
    res.status(404).json({msg:"Invalid Supplier ID"})
    return
  }


    const insertQuery = ` 
    INSERT INTO products (name , stock_quantity , supplier_id)
    VALUES(?,?,?)
    `
   const [insertResult] = await pool.execute(insertQuery , [productName , stockQuantity , supplierId])
   res.status(201).json({msg:"created" , insertResult})

}
export async function getProducts(req,res){



    const searchQuery = `
    SELECT * FROM products 

    `

  const [searchResult] = await pool.execute(searchQuery)

  res.status(200).json({products:searchResult})




    

}


export async function getProductById(req,res){

const {productId} = req.params 

    const searchQuery = `
    SELECT * FROM products 
    WHERE id = ?

    `

  const [searchResult] = await pool.execute(searchQuery , [productId])

  res.status(200).json({products:searchResult})




    

}
export async function updateProduct(req,res){

const {productId} = req.params 
const {productName,stockQuantity} = req.body ;

    const updatequery = `
    UPDATE  products
    SET name = ? , stock_quantity = ?
    WHERE id = ?

    `

  const [updateReslult] = await pool.execute(updatequery , [productName , stockQuantity ,productId]) ;
  !updateReslult.affectedRows?res.status(404).json({msg:"Invalid product ID"}):
    res.status(200).json({msg:"updated"})






    

}
export async function deleteProduct(req,res){

const {productId} = req.params 


 const deletequery = `
  DELETE FROM products
  WHERE id  = ?

    `

  const [deleteResult] = await pool.execute(deletequery , [productId]) ;
  !deleteResult.affectedRows?res.status(404).json({msg:"Invalid product ID"}):
    res.status(200).json({msg:"deleted"})






    

}