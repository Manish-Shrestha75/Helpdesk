import { Request, Response } from 'express';
import { registerService, loginService,getUserProfileService,getAllUsersService } from '../service/authService';

// REGISTER CONTROLLER
export const registerController = async (req: Request, res: Response) => {
  try {
    const { name, email, password, confirmPassword, role } = req.body;
    const result = await registerService(name, email, password, confirmPassword, role);

    if (result?.error) {
      return res.status(400).json({ success: false, message: result.error });
    }

    res.status(201).json({ success: true, user: result });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//LOGIN CONTROLLER
export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await loginService(email, password);

    if (!result) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    res.cookie('token', result.token, {
      httpOnly: true,
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000 
    });

    res.status(200).json({ success: true, user: result.user });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getUserProfileController = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id; 
    const result = await getUserProfileService(userId);

    if (!result) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, user: result });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getAllUsersController = async (_req: Request, res: Response) => {
  try {
    const users = await getAllUsersService();
    res.status(200).json({ success: true, users });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};