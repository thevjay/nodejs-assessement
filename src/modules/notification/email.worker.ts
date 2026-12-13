import { Worker } from "bullmq";
import { redisConnection } from "../../config/redis";

export const emailWorker = new Worker(
    "email-queue",
    async (job) => {
        console.log("Processing job:", job.name);

        const { email, name } = job.data;

        console.log(`Sending welcome email to ${name}`);
        console.log(`Email: ${email}`);

        // Later , integrate an actual email service here
    },
    {
        connection: redisConnection,
        concurrency: 5
    }
);

emailWorker.on("completed", (job) => {
    console.log(`Job ${job.id} completed`);
});

emailWorker.on("failed", (job, error) => {
    console.error(`Job ${job?.id} failed: `, error.message)
})