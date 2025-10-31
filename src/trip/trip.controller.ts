import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { TripService } from './trip.service';
import { Trip } from './entities/trip.entity';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { TripExistsPipe } from './pipes/trip-exists.pipe';

@Controller('trip')
export class TripController {
  constructor(private readonly tripsService: TripService) {}

  @Get()
  async findAll(): Promise<Trip[]> {
    return await this.tripsService.findAll();
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe, TripExistsPipe) id: number,
  ): Promise<Trip> {
    return await this.tripsService.findOne(id);
  }

  @Post('')
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createTripData: CreateTripDto): Promise<Trip> {
    return await this.tripsService.create(createTripData);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe, TripExistsPipe) id: number,
    updateTripData: UpdateTripDto,
  ): Promise<Trip> {
    return await this.tripsService.update(id, updateTripData);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @Param('id', ParseIntPipe, TripExistsPipe) id: number,
  ): Promise<void> {
    await this.tripsService.remove(id);
  }
}
