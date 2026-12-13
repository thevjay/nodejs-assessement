import { Router } from "express"


import {login,registerHandler } from "./auth.controller"

import { validateBody } from "../../middleware/validate.middleware"

import { loginSchema,registerSchema} from "./auth.validation"

const router = Router();

router.post("/register",validateBody(registerSchema),registerHandler)

router.post("/login",validateBody(loginSchema),login)

export default router;