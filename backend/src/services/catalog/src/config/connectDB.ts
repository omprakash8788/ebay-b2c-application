import sequelize from "./database.js";

const connectDB = async():Promise<void>=>{
   try {
    await sequelize.authenticate()
        console.log("Catalog PostgreSQL database connected");
    
   } catch (error) {
       console.error("Unable to connect to Catalog database:", error);
    throw error;
   }
}

export default connectDB;
