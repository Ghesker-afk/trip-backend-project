import {
  ArgumentMetadata,
  Injectable,
  NotFoundException,
  PipeTransform,
} from '@nestjs/common';
import { TripService } from '../trip.service';

@Injectable()
export class TripExistsPipe implements PipeTransform {
  constructor(private readonly tripsService: TripService) {}

  async transform(value: any, metadata: ArgumentMetadata) {
    try {
      await this.tripsService.findOne(value);
    } catch (error) {
      throw new NotFoundException(`Trip with ID ${value} is not found`);
    }

    return value;
  }
}
