import mongoose from "mongoose";
async function connect() {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log("DB connected");
}

export default connect;
