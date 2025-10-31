import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TripModule } from './trip/trip.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Trip } from './trip/entities/trip.entity';
import { AuthModule } from './auth/auth.module';
import { User } from './auth/entities/user.entity';
import { EventsModule } from './events/events.module';

// o app.module é o nosso módulo raiz a partir de onde todos os outros submódulos são carregados

// é aqui que estabelecemos a conexão com o banco de dados

// o model define a estrutura para os dados (no MongoDB/Mongoose), especificando quais são as propriedades e quais são os respectivos tipos dessas propriedades

// a mesma coisa vale para as entidades: elas definem a estrutura dos dados

@Module({
  imports: [
    TripModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'royale123',
      database: 'trip-backend',
      entities: [Trip, User], // aqui devemos colocar todas as entidades utilizadas pelo nosso db
      synchronize: true, // não deve ser usada em produção
    }),
    AuthModule,
    EventsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
