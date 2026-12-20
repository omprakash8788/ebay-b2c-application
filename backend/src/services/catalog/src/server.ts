import "dotenv/config";
import app from "./app.js";

const PORT =Number(process.env.CATALOG_PORT) || 4001;

app.listen(PORT, ()=>{
  console.log(`Catalog Service running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`); 
})