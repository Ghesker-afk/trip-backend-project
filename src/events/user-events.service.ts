import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { User } from 'src/auth/entities/user.entity';

export interface UserRegisteredEvent {
  user: {
    id: number;
    email: string;
    username: string;
  };
  timeStamp: Date;
}

@Injectable()
export class UserEventsService {
  constructor(private readonly eventEmitter: EventEmitter2) {}

  // vamos sempre emitir um evento quando um usuário for registrado
  emitUserRegistered(user: User): void {
    const userRegisteredEventData: UserRegisteredEvent = {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      },
      timeStamp: new Date(),
    };

    // esse método .emit() vai usar dois o argumentos: primeiro, o nome do evento, e segundo os dados associados ao evento
    this.eventEmitter.emit('user.registered', userRegisteredEventData);
  }
}
