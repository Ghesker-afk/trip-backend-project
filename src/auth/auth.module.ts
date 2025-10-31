import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './strategies/jwt.strategy';
import { RolesGuard } from './guards/roles-guard';

@Module({
  // isso vai tornar o repositório da entidade User avaliável para injeção
  // torna a entidade avaliável no escopo desse módulo
  imports: [
    TypeOrmModule.forFeature([User]),
    // passport module
    PassportModule,
    // configure JWT
    JwtModule.register({}),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, RolesGuard], // jwt strategy, roles guard -> todo
  exports: [AuthService, RolesGuard], // roles guard -> todo
})
export class AuthModule {}
