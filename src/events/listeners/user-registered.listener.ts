// na vida real, quando um usuário faz o seu cadastro você mandaria um email ou pelo menos daria uma notificação em tempo real

import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { UserRegisteredEvent } from '../user-events.service';

// os event listeners vão responder simplesmente responder aos eventos emitidos pelo event emitter

// event listeners -> respond to the events emitted by event emitter

@Injectable()
export class UserRegisteredListener {
  private readonly logger = new Logger(UserRegisteredListener.name);

  @OnEvent('user.registered')
  handleUserRegisteredEvent(event: UserRegisteredEvent): void {
    const { user, timeStamp } = event;

    // real app -> you will mainly do action here
    // enviar ou verificar o email
    this.logger.log(
      `Welcome, ${user.email}! Your account created at ${timeStamp.toISOString()}`,
    );
  }
}
