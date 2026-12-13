import { Router } from "express";
import { sendWelcomeEmail } from "./email.controller";

const router = Router();

router.post("/welcome", sendWelcomeEmail);

export default router;