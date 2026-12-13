import { Queue } from "bullmq";
import { redisConnection } from "../../config/redis"


export const emailQueue = new Queue("email-queue", {
    connection: redisConnection,
})

export const addWelcomeEmailJob = async (email: string, name: string) => {
    await emailQueue.add(
        "welcome-email",
        { email, name},
        {
            attempts: 3,
            backoff: {
                type: "exponential",
                delay: 2000
            },
            removeOnComplete: true,
        }
    )

    console.log("Welcome email job added")
}