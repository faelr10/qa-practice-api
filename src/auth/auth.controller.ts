import { Controller, Post, Body, HttpCode, UnauthorizedException } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiUnauthorizedResponse,
  ApiBadRequestResponse,
  ApiBody,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { ErrorResponseDto } from '../common/dto/response.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(200)
  @ApiOperation({ summary: 'Realizar login', description: 'Autentica um usuário cadastrado e retorna um token válido por 5 minutos.' })
  @ApiBody({ type: LoginDto })
  @ApiOkResponse({ description: 'Login realizado com sucesso', type: LoginResponseDto })
  @ApiUnauthorizedResponse({ description: 'Email ou senha inválidos', type: ErrorResponseDto })
  @ApiBadRequestResponse({ description: 'Dados de entrada inválidos (campos faltantes ou formato incorreto)', type: ErrorResponseDto })
  login(@Body() loginDto: LoginDto) {
    const token = this.authService.validateUser(loginDto.email, loginDto.password);

    if (!token) {
      throw new UnauthorizedException('Email ou senha inválidos');
    }

    return {
      message: 'Login realizado com sucesso',
      token,
      expiresIn: '5 minutos',
    };
  }
}
