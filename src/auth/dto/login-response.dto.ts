import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseDto {
  @ApiProperty({ example: 'Login realizado com sucesso' })
  message: string;

  @ApiProperty({ example: 'eyJ1c2VySWQiOjEsImVtYWlsIjoiam9hb0BlbWFpbC5jb20iLCJleHAiOjE3MzI...' })
  token: string;

  @ApiProperty({ example: '5 minutos' })
  expiresIn: string;
}
