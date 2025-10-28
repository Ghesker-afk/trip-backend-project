import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class UpdateTripDto {
  @IsOptional()
  @IsNotEmpty({ message: 'Please, give trip a title!' })
  @IsString({ message: 'The title of the trip must be a string.' })
  @MinLength(5, { message: 'The title must be at least 5 characters long.' })
  title?: string;

  @IsOptional()
  @IsString({ message: 'The description of the trip must be a string.' })
  description?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'Please provide a starting date for the trip!' })
  @IsDateString({}, { message: 'Please provide a valid date format!' })
  startDate?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'Please provide a ending date for the trip!' })
  @IsDateString({}, { message: 'Please provide a valid date format!' })
  endDate?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'Please, provide a cost for the trip!' })
  @IsNumber({}, { message: 'Please provide a valid cost!' })
  @IsPositive({ message: 'The cost must be a positive number!' })
  @Min(500, { message: 'The minimum trip cost is 500.' })
  price?: number;
}
