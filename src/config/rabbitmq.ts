import amqp from "amqplib";
import { env } from "./env";

export const connectRabbitMQ = async () => {
    const connection = await amqp.connect(env.RABBITMQ_URL);
    const channel = await connection.createChannel();

    console.log("RabbitMQ connected");

    return { connection, channel };
}