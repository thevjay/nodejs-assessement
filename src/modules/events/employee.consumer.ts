import { connectRabbitMQ } from "../../config/rabbitmq";

export const startEmployeeConsumer = async () => {

    const { channel } = await connectRabbitMQ();

    const queue = "employee-created";

    await channel.assertQueue(queue,{
        durable: true,
    });

    await channel.prefetch(1);

    console.log("Employee consumer started");

    await channel.consume(queue, async (message) => {
        if (!message) return;

        try {
            const event = JSON.parse(message.content.toString());

            console.log("Received event:", event);

            // Process employee-created event here
            
            channel.ack(message);
        }catch(err){
            console.error("Message processing failed:", err);

            // Do not acknowledge a failed message.
            // Re-queueing is only a simple demonstration.
            // production systems should use bounded retries and a DLQ.
            channel.nack(message, false, false);
        }
    });
};