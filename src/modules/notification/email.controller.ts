import { Request, Response, NextFunction } from "express";
import { addWelcomeEmailJob } from "./email.queue";

export const sendWelcomeEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, name } = req.body;

    await addWelcomeEmailJob(email, name);

    res.status(202).json({
      success: true,
      message: "Email job added to queue",
    });
  } catch (error) {
    next(error);
  }
};