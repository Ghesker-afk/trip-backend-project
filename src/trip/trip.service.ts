import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Trip } from './entities/trip.entity';
import { Repository } from 'typeorm';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';

// a principal ideia de providers é que eles podem ser injetados como uma dependência.

@Injectable()
export class TripService {
  constructor(
    @InjectRepository(Trip)
    private tripsRepository: Repository<Trip>,
  ) {}

  // esse método retorna todas as viagens programadas pelo usuário
  async findAll(): Promise<Trip[]> {
    return await this.tripsRepository.find();
  }

  async findOne(id: number): Promise<Trip> {
    const trip = await this.tripsRepository.findOne({
      where: { id: id },
    });

    // verificar se a viagem com o id especificado existe
    if (!trip) {
      throw new NotFoundException('The trip with the passed id was not found.');
    }

    return trip;
  }

  async create(createTripDto: CreateTripDto) {
    const trip = this.tripsRepository.create({
      title: createTripDto.title,
      description: createTripDto.description,
      price: createTripDto.price,
      startDate: createTripDto.startDate,
      endDate: createTripDto.endDate,
    });

    await this.tripsRepository.save(trip);

    return trip;
  }

  async update(tripId: number, updateTripData: UpdateTripDto): Promise<Trip> {
    const findTripToUpdate = await this.tripsRepository.findOne({
      where: { id: tripId },
    });

    // verificar se a viagem não existe
    if (!findTripToUpdate) {
      throw new NotFoundException('The trip was not found.');
    }

    if (updateTripData.title) {
      findTripToUpdate.title = updateTripData.title;
    }

    if (updateTripData.description) {
      findTripToUpdate.description = updateTripData.description;
    }

    if (updateTripData.startDate) {
      findTripToUpdate.startDate = new Date(updateTripData.startDate);
    }

    if (updateTripData.endDate) {
      findTripToUpdate.endDate = new Date(updateTripData.endDate);
    }

    if (updateTripData.price) {
      findTripToUpdate.price = updateTripData.price;
    }

    return await this.tripsRepository.save(findTripToUpdate);
  }

  async remove(tripId: number): Promise<void> {
    const findTripToDelete = await this.tripsRepository.findOne({
      where: { id: tripId },
    });

    // verificar se a viagem não existe
    if (!findTripToDelete) {
      throw new NotFoundException('The trip was not found.');
    }

    await this.tripsRepository.remove(findTripToDelete);
  }
}
