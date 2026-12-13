import app from "./app"
import { env } from "./config/env"
import { connectDB,pool} from "./config/database"
import { publishEmployeeCreated } from "./modules/events/employee.producer";

const startServer = async () => {
    try {
        
        // Connect database
        await connectDB();
        
        await publishEmployeeCreated({id: 1,name:"vijay"})
        app.listen(env.PORT, () => {
            console.log(`Server running on port ${env.PORT}`)
        })
    }catch(err){
        console.log("Application startup failed")
        
        await pool.end();

        process.exit(1);
    }
}

startServer();