import { Pool } from "pg"
import { env } from "./env"

// Create PostgreSQL connection pool
export const pool = new Pool({
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME,
    user: env.DB_USER,
    password: env.DB_PASSWORD,

    max:10
})

// Verify database connection
export const connectDB = async () => {
    try {
        const result = await  pool.query(
            "SELECT NOW() AS current_time"
        )
        // const data =await pool.query(
        //     "CREATE TABLE users (id SERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL,password TEXT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);"
        // )
        // console.log(data)
        // const id = 1
        // const data = await pool.query(
        //     "SELECT * FROM users where id = $1",[id]
        // )
        console.log("PostgreSQL connected successfully")
        // console.log(result)
    } catch(err){
        console.error("Err", err)
        throw err;
    }
}