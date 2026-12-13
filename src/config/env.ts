import dotenv from "dotenv";

// Load env variables
dotenv.config();


// Validate required variables
if(!process.env.PORT){
    throw new Error("PORT is missing")
}

// Export configuration
export const env = {
    PORT: Number(process.env.PORT),

    NODE_ENV: process.env.NODE_ENV || "development",

    DB_HOST: process.env.DB_HOST,
    DB_PORT: Number(process.env.DB_PORT),
    DB_NAME: process.env.DB_NAME,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,

    JWT_SECRET: String(process.env.JWT_SECRET),

    REDIS_URL: process.env.REDIS_URL || "redis://localhost:6379",

    RABBITMQ_URL: process.env.RABBITMQ_URL || "amqp://localhost:5672"

}