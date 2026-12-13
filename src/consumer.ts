import { startEmployeeConsumer } from "./modules/events/employee.consumer";

startEmployeeConsumer().catch((error) => {
    console.error("Consumer startup failed:", error);
    process.exit(1);
})