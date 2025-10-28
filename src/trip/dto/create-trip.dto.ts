import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreateTripDto {
  @IsNotEmpty({ message: 'Please, give trip a title!' })
  @IsString({ message: 'The title of the trip must be a string.' })
  @MinLength(5, { message: 'The title must be at least 5 characters long.' })
  title: string;

  @IsString({ message: 'The description of the trip must be a string.' })
  description: string;

  @IsNotEmpty({ message: 'Please provide a starting date for the trip!' })
  @IsDateString({}, { message: 'Please provide a valid date format!' })
  startDate: string;

  @IsNotEmpty({ message: 'Please provide a ending date for the trip!' })
  @IsDateString({}, { message: 'Please provide a valid date format!' })
  endDate: string;

  @IsNotEmpty({ message: 'Please, provide a cost for the trip!' })
  @IsNumber({}, { message: 'Please provide a valid cost!' })
  @IsPositive({ message: 'The cost must be a positive number!' })
  @Min(500, { message: 'The minimum trip cost is 500.' })
  price: number;
}
