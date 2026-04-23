import { Router } from "express";
import userRoutes from "./user.routes.js";
import authRouter from "./auth.routes.js";

const apiRoutes =Router()

apiRoutes
    .use("/users", userRoutes)
    .use("auth",authRouter)

export default apiRoutes