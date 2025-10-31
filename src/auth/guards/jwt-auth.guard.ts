import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// esse guard vai proteger as rotas que requerem autenticação -> protege as rotas (simples), e usa a estratégia Jwt para isso.

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
