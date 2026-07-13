import { Router } from "express";
import { legalIntake } from "../controllers/legal.controller";
console.log("LEGAL ROUTES LOADED");

export const legalRouter = Router();

legalRouter.post("/intake", legalIntake);