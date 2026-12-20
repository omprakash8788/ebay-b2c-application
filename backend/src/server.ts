import "dotenv/config";
import app from "./gateway/app.js";

const PORT = Number(process.env.PORT) || 4000;

app.listen(PORT,()=>{
    console.log(`API Gateway running on port ${PORT}`)

  console.log(`Health check: http://localhost:${PORT}/api/health`);
})