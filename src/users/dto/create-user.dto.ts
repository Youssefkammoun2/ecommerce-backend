import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Ali Ben Salah' }) name: string;
  @ApiProperty({ example: 'ali@example.com' }) email: string;
}
