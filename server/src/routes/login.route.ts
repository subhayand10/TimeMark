import { Router } from "express";
import registerController from "../controller/register.controller";
import UserValidation from "../Middleware/UserValidation.middleware";
import { UserRegistrationSchema } from "../Schema/User.schema";

const router = Router();

router.post("/", UserValidation(UserRegistrationSchema), registerController);

export default router;
