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
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { TripService } from './trip.service';
import { Trip } from './entities/trip.entity';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { TripExistsPipe } from './pipes/trip-exists.pipe';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorators';
import { Roles } from 'src/auth/decorators/roles.decorators';
import { UserRole } from 'src/auth/entities/user.entity';
import { RolesGuard } from 'src/auth/guards/roles-guard';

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

  @UseGuards(JwtAuthGuard)
  @Post('')
  @HttpCode(HttpStatus.CREATED)
  @UsePipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  )
  async create(
    @Body() createTripData: CreateTripDto,
    @CurrentUser() user: any,
  ): Promise<Trip> {
    return await this.tripsService.create(createTripData, user);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe, TripExistsPipe) id: number,
    updateTripData: UpdateTripDto,
    @CurrentUser() user: any,
  ): Promise<Trip> {
    return await this.tripsService.update(id, updateTripData, user);
  }

  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @Param('id', ParseIntPipe, TripExistsPipe) id: number,
  ): Promise<void> {
    await this.tripsService.remove(id);
  }
}
