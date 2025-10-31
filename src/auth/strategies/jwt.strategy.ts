import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from "../auth.service";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),// vai validar o token JWT e extrair as informações do usuário dele
      ignoreExpiration: false,
      secretOrKey: 'jwt_secret',
    });
  }

  async validate(payload: any) {
    try {
      // esse sub está vindo do id que foi colocado no token quando geramos ele

      // lembrando que o token é extraído a partir da etapa anterior, no ExtractJwt.fromAuthHeaderAsBearerToken().
      const user = await this.authService.getUserById(payload.sub);

      return {
        ...user,
        role: payload.role, // é user ou admin?
      }
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}