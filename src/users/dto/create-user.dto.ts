import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Ana Costa', description: 'Nome completo do usuário' })
  @IsString({ message: 'O campo name deve ser uma string' })
  @IsNotEmpty({ message: 'O campo name é obrigatório' })
  name: string;

  @ApiProperty({ example: 'ana@email.com', description: 'Email único do usuário' })
  @IsEmail({}, { message: 'O campo email deve ser um email válido' })
  @IsNotEmpty({ message: 'O campo email é obrigatório' })
  email: string;

  @ApiProperty({ example: 'minhasenha123', description: 'Senha (mínimo 6 caracteres)', minLength: 6 })
  @IsString({ message: 'O campo password deve ser uma string' })
  @IsNotEmpty({ message: 'O campo password é obrigatório' })
  @MinLength(6, { message: 'O campo password deve ter no mínimo 6 caracteres' })
  password: string;
}
