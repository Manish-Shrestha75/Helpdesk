import { Router } from 'express';
import { getAllUsersController, getUserProfileController, loginController, registerController } from '../controller/authController';
import { authenticate, isAdmin } from '../middleware/middleware';
import { loginSchema, registerSchema, validateRequest } from '../utils/ZodValidation/authZod';

const router = Router();

router.post('/register', validateRequest(registerSchema), registerController);
router.post('/login', validateRequest(loginSchema),loginController);
router.get('/profile', authenticate, getUserProfileController);
router.get('/users', authenticate, isAdmin, getAllUsersController);

export default router;
