import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const dbHost = process.env.DB_HOST;
const dbName = process.env.DB_NAME;
const dbUser = process.env.DB_USER;
const dbPass = process.env.DB_PASS;
const dbPort = process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306;

if (!dbHost || !dbName || !dbUser || !dbPass) {
    throw new Error("Database environment variables are not defined.");
}

// Create a connection pool
const dbConnection = mysql.createPool({
    host: dbHost,
    user: dbUser,
    password: dbPass,
    database: dbName,
    port: dbPort,
    waitForConnections: true,
    connectionLimit: 10,      // adjust pool size
    queueLimit: 0
});

export const connectToDatabase = async () => {
    try {
        const connection = await dbConnection.getConnection();
        console.log("MySQL Database connected successfully with connection pooling");
        connection.release(); // release connection back to dbConnection
    } catch (error) {
        console.error("Unable to connect to MySQL database:", error);
    }
};

export default dbConnection;
