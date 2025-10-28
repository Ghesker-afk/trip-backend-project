import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterUserDto {
  @IsNotEmpty({ message: 'Please provide a value!' })
  @IsEmail({}, { message: 'The value must be a valid email.' })
  email: string;

  @IsNotEmpty({
    message: 'The username is required. Please provide a username!',
  })
  @IsString({ message: 'The username must be a string!' })
  @MinLength(5, { message: 'The username must be at least 5 characters long.' })
  username: string;

  @IsNotEmpty({
    message: 'The password is required. Please provide a password!',
  })
  @IsString({ message: 'The password must be a string!' })
  @MinLength(5, { message: 'The password must be at least 5 characters long.' })
  password: string;
}
