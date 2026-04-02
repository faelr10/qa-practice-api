import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      throw new UnauthorizedException(
        'Token não fornecido. Envie o header Authorization: Bearer <token>',
      );
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      throw new UnauthorizedException(
        'Formato de token inválido. Use: Bearer <token>',
      );
    }

    const token = parts[1];
    const payload = this.authService.verifyToken(token);

    if (!payload) {
      throw new UnauthorizedException('Token inválido ou expirado');
    }

    request.user = payload;
    return true;
  }
}
