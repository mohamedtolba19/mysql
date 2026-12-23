import { pool } from "../../DB/dbConnection.js";

export async function addCategory(req,res){


    const {categoryName , categoryType , categoryConstraint } = req.body ;


    const alterQuery = `
    ALTER TABLE products
ADD COLUMN ${categoryName} ${categoryType} ${categoryConstraint};
    
    `

 const alterResult = await   pool.execute(alterQuery)
    res.status(200).json({msg:"added"})
}
export async function removeCategory(req,res){


    const {categoryName  } = req.body ;


    const alterQuery = `
    ALTER TABLE products
DROP COLUMN ${categoryName} ;
    
    `

 const alterResult = await   pool.execute(alterQuery)
      res.status(200).json({msg:"deleted"})
}

export async function changeContactNumber(req,res){

  const {dateType} = req.body ;

     const alterQuery = `
     ALTER TABLE suppliers
MODIFY COLUMN contact_number ${dateType};
     
     `
       await pool.execute(alterQuery);
      res.status(200).json({msg:"contact number changed successfully" })
}

export async function addNotNull(req,res) {

 const alterQuery = `
  ALTER TABLE products
MODIFY COLUMN name VARCHAR(255)  NOT NULL;
  
  ` 
 await pool.execute(alterQuery)
 res.status(200).json({msg:"added not null successfully"})

    
}

export async function addSupplier(req,res){

 
    const addQuery = `
     
    INSERT INTO suppliers (name, contact_number)
VALUES ('FreshFoods', '01001234567');
    
    `
   await pool.execute(addQuery);
   res.status(200).json({msg:"addedd succesfully"})



}
export async function addProducts(req,res){

 
    const addQuery = `
     
    INSERT INTO products (name,price,stock_quantity,supplier_id)
VALUES ('Milk', '15.00' , '50' , 3),
 ('Bread', '10.00' , '30' , 3),
 ('Eggs', '20.00' , '40' , 3)
    
    `
   await pool.execute(addQuery);
   res.status(200).json({msg:"addedd succesfully"})



}
export async function addSale(req,res){

 
    const addQuery = `
     
    INSERT INTO sales (quantity_sold,sale_date,product_id)
VALUES (2, '2025-05-20' ,5)
    `
   await pool.execute(addQuery);
   res.status(200).json({msg:"addedd succesfully"})



}

export async function changePrice(req,res){

    const {productId} = req.params ;
    const {price} = req.body ;

   const updateQuery = `
      
   UPDATE PRODUCTS
   SET price  = ? 
   WHERE id = ?
    
    `


    await pool.execute(updateQuery,[price,productId]);
    res.status(200).json({msg:"price updated successfully"})

}
export async function deleteSpecificProduct(req,res){

    const {productId} = req.params ;
    

   const deleteQuery = `
      
   DELETE FROM products
   WHERE id = ?
    `

    await pool.execute(deleteQuery,[productId]);
    res.status(200).json({msg:"product deleted succesfully"})

}

