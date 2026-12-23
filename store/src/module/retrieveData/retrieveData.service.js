import { pool } from "../../DB/dbConnection.js";

export async function retriveTotalQunatity(req,res){

  const {productId} = req.params ;

  const query = `
   SELECT sum(quantity_sold) as totalSold
   FROM sales
   WHERE product_id = ?
  
  `
 const [queryResult] = await pool.execute(query, [productId]);
 res.status(200).json({totalSold:Number(queryResult[0].totalSold)})


}

export async function retrieveSales(req,res){



    const query = `
    
     SELECT p.name as productName , s.quantity_sold as QuantitySold , s.sale_date as SaleDate 
     FROM sales as s
     JOIN products as p
     ON s.product_id = p.id

    `

  const [queryResult] = await  pool.execute(query);
  res.status(200).json({allSales : queryResult})


}

export async function createStoreManager(req, res) {
  try {
    await pool.query(
      "CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY ?",
      [process.env.STORE_MANAGER_PASSWORD]
    );

    await pool.query(
      "GRANT SELECT, INSERT, UPDATE ON ??.* TO 'store_manager'@'localhost'",
      [process.env.DB_NAME]
    );

    res.status(201).json({ msg: "store_manager created and permissions granted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "could not create user" });
  }
}

export async function revokeUpdate(req, res) {
  try {
    await pool.query(
      "REVOKE UPDATE ON ??.* FROM 'store_manager'@'localhost'",
      [process.env.DB_NAME]
    );
    res.status(200).json({ msg: "UPDATE permission revoked" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "could not revoke permission" });
  }
}

export async function grantDeleteOnSales(req, res) {
  try {
    await pool.query(
      "GRANT DELETE ON ??.?? TO 'store_manager'@'localhost'",
      [process.env.DB_NAME, "sales"]
    );
    res.status(200).json({ msg: "DELETE granted on Sales" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "could not grant permission" });
  }
}