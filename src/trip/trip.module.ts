import { Module } from '@nestjs/common';
import { TripController } from './trip.controller';
import { TripService } from './trip.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Trip } from './entities/trip.entity';
import { AuthModule } from 'src/auth/auth.module';

// esse módulo reúne os controladores e os serviços relacionados com Trip (essa é a função de um módulo no Nest.js)

// precisamos usar o método .forFeature no módulo em que desejamos utilizar o repositório de uma determinada entidade, e passar essa (ou essas) entidades no formato de array

@Module({
  // isso vai tornar o repositório da entidade Trip avaliável para injeção
  // torna a entidade avaliável no escopo desse módulo
  imports: [TypeOrmModule.forFeature([Trip]), AuthModule],
  controllers: [TripController],
  providers: [TripService],
})
export class TripModule {}
