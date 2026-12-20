import { Router } from "express";

const healthRouter = Router();

healthRouter.get("/health",(_req, res)=>{
    res.status(200).json({
        success:true,
        message:"API Gateway is running",
        service:"api-gateway",
        timestamp:new Date().toISOString(),
    })
})
export default healthRouter;
