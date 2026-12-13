import { Request, Response, Router } from "express";

import { createUserHandler,deleteUserHandler,getAllUsersHandler,getUserByIdHandler,updateUserHandler } from "./user.controller"

import { validateBody } from "../../middleware/validate.middleware"

import { createUserSchema,updateUserSchema } from "./user.validation";
import { authenticate } from "../../middleware/auth.middleware";
import { getUserByIdRepo } from "./user.repository";

const router = Router();

router.get("/me", authenticate,async (req:Request, res:Response, next) => {
  try {
    const userId = Number(req.userId);
    console.log()
    const user = await getUserByIdRepo(userId);

    res.status(200).json({
      success: true,
      data: user
    });

  } catch (error) {
    next(error);
  }
});
// POST /api/users
router.post("/",validateBody(createUserSchema),createUserHandler);

// GET /api/users
router.get("/", getAllUsersHandler);

// GET /api/users/:id
router.get("/:id", getUserByIdHandler);

// PUT /api/users/:id
router.put("/:id", validateBody(createUserSchema.pick({ name: true })),updateUserHandler);

// DELETE /api/users/:id
router.delete("/:id", deleteUserHandler);


export default router;