import express from "express";
import appConfig from "./config/app.config.js";
import { connectDb } from "./config/db.config.js";
import apiRoutes from "./routes/index.routes.js";

const app = express()

app.use(express.json());

app.use("/api",apiRoutes)

connectDb()
    .then((res) => console.log(res))
    .catch((err) => console.log(err))
    
app.all("*splat", (req,res)=>{
    res.status(404).send({
        success: false,
        message: `Given URL ${req.url} not found`
    })
})

app.listen(appConfig.APP_PORT, () =>{
    console.log(`listening on ${appConfig.APP_PORT}`);
})