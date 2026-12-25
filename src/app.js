//-----------------
const express = require("express");
const mongoose = require("mongoose");
const { createClient } = require("redis");
const { Client } = require("pg");
const os = require("os");
//----------------------

//init app
const PORT = process.env.PORT || 4000;
const app = express();
//----------
//connect to redis
const redisClient = createClient({
  url: process.env.REDIS_URI,
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));
redisClient.on("connect", () => console.log("Connected To Redis"));

redisClient.connect();
//------------------
// connect db mongodb
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("connection successfully"))
  .catch(
    async (err) => await console.log(`faild to connect database ---> ${err}`),
  );
//----------------
// connect db postgreSQL
const postgresClient = new Client({
  connectionString: process.env.POSTGRES_URI,
});

async function connectionPostgres() {
  try {
    await postgresClient.connect();
    console.log("connect to postgreSql successfully");
  } catch (err) {
    console.log("something went wrong", err);
  }
}

connectionPostgres();
//-------------------

//END POINTS
app.get("/", async (req, res) => {
  try {
    await redisClient.set("products", "products....");
    console.log(`traffic from ${os.hostname}`);
    console.log(`traffic from ${os.hostname()}`);
    res.send("<h1>Hello Docker!</h1>");
  } catch (err) {
    res.status(500).send("something went wrong..");
  }
});

app.get("/data", async (req, res) => {
  try {
    const data = await redisClient.get("products");
    res.send(`<h1>${data}</h1>`);
  } catch (err) {
    res.status(500).send("something wrong...");
  }
});
//-------------

//------------------
app.listen(PORT, () => {
  console.log(`server run on port: ${PORT}`);
});
