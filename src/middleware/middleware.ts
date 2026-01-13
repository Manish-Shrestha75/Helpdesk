import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'my_secret_key';

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    let token: string | null = null;

 
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }


    if (!token && req.cookies?.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token missing'
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as {
      id: string;
      role: string;
    };

    (req as any).user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
};


export const isAdmin = (req: Request, res: Response, next: NextFunction)=>{
    const user = (req as any).user;

    if(!user || user.role  !== 'admin'){
            return res.status(401).json({
            success: false,
            message:"Only admin can access"
        });

    }
    next();
};
