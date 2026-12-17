import express from "express";
import dotenv from "dotenv";
dotenv.config({ path: "../.env" });

import connect from "./config/db.js";
const app = express();
const PORT = process.env.PORT;

async function start() {
  try {
    await connect();

    app.listen(PORT, () => {
      console.log(`listening to port ${PORT}`);
    });
  } catch (error) {
    console.log("failed to start or connect", error);
  }
}

start();
