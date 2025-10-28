import { Body, Controller, Get, Post } from '@nestjs/common';
import { TripService } from './trip.service';
import { Trip } from './entities/trip.entity';
import { CreateTripDto } from './dto/create-trip.dto';

@Controller('trip')
export class TripController {
  constructor(private tripsService: TripService) {}

  @Get()
  async findAll(): Promise<Trip[]> {
    return await this.tripsService.findAll();
  }

  @Post()
  async create(@Body() createTripDto: CreateTripDto): Promise<Trip> {
    return await this.tripsService.create(createTripDto);
  }

    
}
