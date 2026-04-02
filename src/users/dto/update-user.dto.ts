import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiPropertyOptional({ example: 'João Atualizado', description: 'Novo nome do usuário' })
  @IsString({ message: 'O campo name deve ser uma string' })
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ example: 'novo@email.com', description: 'Novo email do usuário' })
  @IsEmail({}, { message: 'O campo email deve ser um email válido' })
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({ example: 'novasenha456', description: 'Nova senha (mínimo 6 caracteres)', minLength: 6 })
  @IsString({ message: 'O campo password deve ser uma string' })
  @MinLength(6, { message: 'O campo password deve ter no mínimo 6 caracteres' })
  @IsOptional()
  password?: string;
}
