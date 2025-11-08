import mongoose, { Mongoose } from "mongoose";

const mongoConnectionString = "mongodb+srv://a6925220:ytri72wmFcOPFZ3o@cluster0.srrix.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "pwlcr";
export const connectDb = async () => {
  try {
    const mongoUri = `${mongoConnectionString}/${dbName}`;
    const connection = await mongoose.connect(mongoUri);
    console.log(`Database connected successfully (Host: ${connection.connection.host})`);
  } catch (error) {
    console.log("DB connection Failed :: ", error);
    throw new Error(error);
  }
}