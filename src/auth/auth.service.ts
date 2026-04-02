import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  private readonly TOKEN_EXPIRATION_MS = 5 * 60 * 1000;

  constructor(private readonly usersService: UsersService) {}

  validateUser(email: string, password: string): string | null {
    const user = this.usersService.findByEmail(email);

    if (!user || user.password !== password) {
      return null;
    }

    const payload = {
      userId: user.id,
      email: user.email,
      exp: Date.now() + this.TOKEN_EXPIRATION_MS,
    };

    return Buffer.from(JSON.stringify(payload)).toString('base64');
  }

  verifyToken(token: string): { userId: number; email: string } | null {
    try {
      const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf8'));

      if (!decoded.exp || Date.now() > decoded.exp) {
        return null;
      }

      return { userId: decoded.userId, email: decoded.email };
    } catch {
      return null;
    }
  }
}
