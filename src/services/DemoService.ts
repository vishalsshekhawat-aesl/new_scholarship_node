import dbConnection from "../config/db";

export class DemoService {
    constructor() { }

    public async createDemo(title: string, description: string): Promise<any> {
        try {
            const response = await dbConnection.query(
                "INSERT INTO demo (title, description) VALUES (?, ?)",
                [title, description]
            );
            return response;
        } catch (error) {
            throw error;
        }
    }

    public async getDemo(): Promise<any> {
        try {
            const response = await dbConnection.query("SELECT title, description FROM demo");
            return response[0];
        } catch (error) {
            throw error;
        }
    }
}