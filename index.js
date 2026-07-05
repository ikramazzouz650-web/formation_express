//dans ce fichier l enregistrement de donner est temporaire lorsque le server se relance il efface tout
//impoter express avec deux methodes
//const express = require("express"); methode 1
import dns from "dns";
dns.setDefaultResultOrder("ipv4first");
import express from "express";
import userRouter from "./routes/userTest.route.js";
import dotenv from "dotenv";
import connectDB from "./config/configdb.js";
import userRoutes from "./routes/user.routes.js";
import postroutes from "./routes/poste.route.js";
import reactionroutes from "./routes/reactions.routes.js";
dotenv.config();
//cree un serveur appeler app
const app = express();
//permet au serveur de lire json
app.use(express.json());
//utiliser les router(get,port...)
app.use("/test", userRouter);
app.use("/", userRoutes);
app.use("/", postroutes);
app.use("/", reactionroutes);
//declarer un port
const port = 5000;
//lancer le serveur avec le port declrer deja
//connecter avec la base de donnee
const start = async () => {
  try {
    await connectDB(process.env.Mongodb);
    app.listen(port, () => {
      console.log("serveur is conected on", port);
    });
  } catch (error) {
    console.log("err", error.message);
  }
};
start();

// /200 access
// 400 bad request
// 404 NOTFOUND
// 401 vous n ete pas connecter(probleme de connexion)
//403 not autozized
