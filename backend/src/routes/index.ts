import { Router } from "express";
import { getHealth } from "../controllers/health.controller";
import { legalRouter } from "./legal.routes";

export const apiRouter = Router();

apiRouter.get("/health", getHealth);

apiRouter.use("/legal", legalRouter);
console.log("LEGAL ROUTER REGISTERED");