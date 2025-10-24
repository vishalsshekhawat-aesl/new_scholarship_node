import { Router, Request, Response } from "express";
import { DemoService } from "../services/DemoService";

export class DemoController{
    public router : Router;
    private demoService : DemoService;

    constructor() {
       this.router = Router();
       this.configureRoutes();
       this.demoService = new DemoService();
    }

    private configureRoutes() : void {
       this.router.post("/demo", this.createDemo),
       this.router.get("/demo", this.getDemo)
    }

    private createDemo = async (req : Request, res : Response) => {
       try{
        const {title, description} = req.body;
        const response = await this.demoService.createDemo(title, description);
        return res.status(200).json({response});
       }catch(error){
        throw error;
       }     
    }

     private getDemo = async (req : Request, res : Response) => {
       try{
        const {title, description} = req.body;
        const response = await this.demoService.getDemo();
        return res.status(200).json({response});
       }catch(error){
        throw error;
       }     
    }
}