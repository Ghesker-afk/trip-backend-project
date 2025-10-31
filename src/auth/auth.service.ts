import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserRole } from './entities/user.entity';
import { Repository } from 'typeorm';
import { RegisterUserDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { UserEventsService } from 'src/events/user-events.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
    private readonly userEventService: UserEventsService,
  ) {}

  async register(registerDto: RegisterUserDto) {
    // 1 -> verificar se o usuário já existe
    const existingUser = await this.usersRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException(
        'Email already in use! Please try with a different email',
      );
    }

    // 2 -> vamos criptografar a senha antes de guardá-la no banco de dados para fins de segurança

    // lembre-se que esta senha que estamos obtendo do DTO está vindo do lado do cliente
    const hashedPassword = await this.hashPassword(registerDto.password);

    // 3 -> por fim, vamos criar o usuário com as credenciais que foram passadas e verificadas
    const newlyCreatedUser = this.usersRepository.create({
      email: registerDto.email,
      username: registerDto.username,
      password: hashedPassword,
      role: UserRole.USER,
    });

    const savedUser = await this.usersRepository.save(newlyCreatedUser);

    // emit the user registered event
    this.userEventService.emitUserRegistered(newlyCreatedUser);

    // lembre-se que não podemos retornar a senha do usuário! Por isso faremos um processo de destructuring antes
    const { password, ...result } = savedUser;

    return {
      user: result,
      message: 'Registration successfully! Please login to continue',
    };
  }

  async createAdmin(registerDto: RegisterUserDto) {
    // 1 -> verificar se o usuário já existe
    const existingUser = await this.usersRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException(
        'Email already in use! Please try with a different email',
      );
    }

    // 2 -> vamos criptografar a senha antes de guardá-la no banco de dados para fins de segurança

    // lembre-se que esta senha que estamos obtendo do DTO está vindo do lado do cliente
    const hashedPassword = await this.hashPassword(registerDto.password);

    // 3 -> por fim, vamos criar o usuário com as credenciais que foram passadas e verificadas
    const newlyCreatedUser = this.usersRepository.create({
      email: registerDto.email,
      username: registerDto.username,
      password: hashedPassword,
      role: UserRole.ADMIN,
    });

    const savedUser = await this.usersRepository.save(newlyCreatedUser);

    // lembre-se que não podemos retornar a senha do usuário! Por isso faremos um processo de destructuring antes
    const { password, ...result } = savedUser;

    return {
      user: result,
      message: 'Admin user created successfully! Please login to continue',
    };
  }

  async login(loginDto: LoginUserDto) {
    // 1 -> precisamos encontrar o usuário
    const user = await this.usersRepository.findOne({
      where: { email: loginDto.email },
    });

    // existem duas possibilidades de erro: o usuário pode não existir e ele precisa se registrar primeiro, ou ele pode ter passado a senha errada.

    if (
      !user ||
      !(await this.verifyPassword(loginDto.password, user.password))
    ) {
      throw new UnauthorizedException(
        'Invalid credentials or account not exists',
      );
    }

    // 2 -> vamos gerar os tokens

    // o usuário que estamos passando como argumento nada mais é do que o usuário que está efetuando o login
    const tokens = this.generateTokens(user);
    const { password, ...result } = user;

    return {
      user: result,
      ...tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: 'refresh_secret',
      });

      const user = await this.usersRepository.findOne({
        where: { id: payload.sub },
      });

      if (!user) {
        throw new UnauthorizedException('Invalid token');
      }

      const accessToken = this.generateAccessToken(user);

      return accessToken;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  // find the current user by ID

  // vamos verificar no nosso repositório se existe um usuário com o ID especificado no token (cujas informações estamos extraindo na JwtStrategy!)
  async getUserById(userId: number) {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // nunca vamos retornar a senha do usuário!
    const {password, ...result} = user;

    return result;
  }

  // funções auxiliares (helper functions)
  private async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }

  private async verifyPassword(
    plainPassword: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  private generateTokens(user: User) {
    return {
      accessToken: this.generateAccessToken(user),
      refreshToken: this.generateRefreshToken(user),
    };
  }

  private generateAccessToken(user: User): string {
    // -> no corpo do token, precisamos ter as seguintes informações: email, sub (que é o id) e o role (Role Based Access-Control) -> o usuário é USER ou ADMIN?

    const payload = {
      email: user.email,
      sub: user.id,
      role: user.role,
    };

    return this.jwtService.sign(payload, {
      secret: 'jwt_secret',
      expiresIn: '15min',
    });
  }

  private generateRefreshToken(user: User): string {
    const payload = {
      sub: user.id,
    };

    return this.jwtService.sign(payload, {
      secret: 'refresh_secret',
      expiresIn: '7d',
    });
  }
}
