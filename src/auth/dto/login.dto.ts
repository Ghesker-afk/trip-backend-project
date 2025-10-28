import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginUserDto {
  @IsNotEmpty({ message: 'Please provide a value!' })
  @IsEmail({}, { message: 'The value must be a valid email.' })
  email: string;

  @IsNotEmpty({
    message: 'The password is required. Please provide a password!',
  })
  @IsString({ message: 'The password must be a string!' })
  @MinLength(5, { message: 'The password must be at least 5 characters long.' })
  password: string;
}
