import { ApiProperty } from '@nestjs/swagger';

export class HealthResponseDto {
  @ApiProperty({ example: 'ok' })
  status: string;

  @ApiProperty({ example: 123.456 })
  uptime: number;

  @ApiProperty({ example: '2025-06-01T12:00:00.000Z' })
  timestamp: string;
}
