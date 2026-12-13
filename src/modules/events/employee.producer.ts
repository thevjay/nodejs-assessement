import { connectRabbitMQ } from "../../config/rabbitmq"

export const publishEmployeeCreated = async (employee : {id: number, name: string }) => {

    const { channel } = await connectRabbitMQ();

    const queue = "employee-created";

    await channel.assertQueue(queue,{
        durable: true,
    })


    channel.sendToQueue(
        queue,
        Buffer.from(
            JSON.stringify({
                event: "employee.created",
                data: employee,
            })
        ),
        {
            persistent: true,
        }
    );

    console.log("Employee event published");

    await channel.close();
}