import { ApiProperty } from '@nestjs/swagger';

export class MessageResponseDto {
  @ApiProperty({ example: 'Operação realizada' })
  message: string;
}

export class ErrorResponseDto {
  @ApiProperty({ example: 'Mensagem de erro' })
  message: string;

  @ApiProperty({ example: 'Not Found' })
  error: string;

  @ApiProperty({ example: 404 })
  statusCode: number;
}
