import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Trip } from './entities/trip.entity';
import { Repository } from 'typeorm';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { User, UserRole } from 'src/auth/entities/user.entity';

// a principal ideia de providers é que eles podem ser injetados como uma dependência.

// precisamos usar o repositório nesse serviço para que consigamos interagir com o banco de dados (parecido com os métodos que são disponibilizados a partir dos models no MongoDB/Mongoose)

@Injectable()
export class TripService {
  // como nós queremos trabalhar com a entidade Trip, precisamos ter acesso ao repositório dessa entidade para que possamos usar todos os métodos disponíveis para interagir com o db

  constructor(
    @InjectRepository(Trip)
    private tripsRepository: Repository<Trip>,
  ) {}

  // esse método retorna todas as viagens programadas pelo usuário
  async findAll(): Promise<Trip[]> {
    // precisamos especificar qual usuário está acessando a viagem
    return await this.tripsRepository.find({
      relations: ['username'],
    });
  }

  async findOne(id: number): Promise<Trip> {
    const singleTrip = await this.tripsRepository.findOne({
      where: { id },
      relations: ['username'],
    });

    // verificar se a viagem com o id especificado existe
    if (!singleTrip) {
      throw new NotFoundException(`Trip with ID ${id} is not found`);
    }

    return singleTrip;
  }

  async create(createTripData: CreateTripDto, username: User): Promise<Trip> {
    const newlyCreatedTrip = this.tripsRepository.create({
      title: createTripData.title,
      description: createTripData.description,
      price: createTripData.price,
      startDate: createTripData.startDate,
      endDate: createTripData.endDate,
      username,
    });

    return await this.tripsRepository.save(newlyCreatedTrip);
  }

  async update(
    tripId: number,
    updateTripData: UpdateTripDto,
    user: User,
  ): Promise<Trip> {
    const findTripToUpdate = await this.findOne(tripId);

    if (
      findTripToUpdate.username.id !== user.id &&
      user.role !== UserRole.ADMIN
    ) {
      throw new ForbiddenException('You can only update your own posts');
    }

    // já que para atualizar os dados de uma viagem não é obrigatório passar todas as propriedades, temos que checar uma por uma para ver qual o usuário está editando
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
    const findTripToDelete = await this.findOne(tripId);

    await this.tripsRepository.remove(findTripToDelete);
  }
}
