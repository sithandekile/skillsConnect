import { IsEmail, IsIn, IsString, Matches, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @MinLength(2)
  name: string;

  // International format, digits only or with a leading +, e.g. 27821234567
  @Matches(/^\+?\d{9,15}$/, { message: 'phone must be 9-15 digits in international format, e.g. 27821234567' })
  phone: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsIn(['CUSTOMER', 'WORKER'])
  role: 'CUSTOMER' | 'WORKER';
}
