import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginUserDto {
  @IsNotEmpty({ message: 'Please provide a email' })
  @IsEmail({}, { message: 'Please provide a valid email.' })
  email: string;

  @IsNotEmpty({
    message: 'The password is required. Please provide password',
  })
  @IsString({ message: 'The password must be a string' })
  @MinLength(5, { message: 'The password must be at least 5 characters long.' })
  password: string;
}
