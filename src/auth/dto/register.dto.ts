import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterUserDto {
  @IsNotEmpty({ message: 'Please provide a email' })
  @IsEmail({}, { message: 'Please provide a valid email.' })
  email: string;

  @IsNotEmpty({
    message: 'The username is required! Please provide username',
  })
  @IsString({ message: 'The username must be a string' })
  @MinLength(5, { message: 'The username must be at least 5 characters long.' })
  @MaxLength(30, { message: 'Username can not be longer than 30 characters' })
  username: string;

  @IsNotEmpty({
    message: 'The password is required. Please provide password',
  })
  @IsString({ message: 'The password must be a string' })
  @MinLength(5, { message: 'The password must be at least 5 characters long.' })
  password: string;
}
