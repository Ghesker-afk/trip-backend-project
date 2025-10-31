import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../entities/user.entity';
import { ROLES_KEY } from '../decorators/roles.decorators';

// workflow: cliente envia um request para uma protected route -> o JwtAuthGuard vai validar o token e anexar o usuário atual no request -> o RolesGuard vai checar se o usuário atual tem uma role que é de acordo com a role requerida pela rota

@Injectable()
export class RolesGuard implements CanActivate {
  // reflector -> utility que nos ajuda a acessar os metadados
  constructor(private reflector: Reflector) {}

  // canActivate -> é um método central do guard que determina se tem uma requisição, e caso tenha, se ela deve proceder para o route handler ou não.

  // é como um método next() de um middleware -> determina se um determinado request deve proceder para o route handler ou não
  canActivate(context: ExecutionContext): boolean {
    // 1 -> vamos pegar as roles que são requeridas
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [
        context.getHandler(), // method level metadata
        context.getClass(), // class level metadata
      ],
    );

    // 2 -> se a rota não tem nenhuma role requerida, então significa que ela pode ser acessada por qualquer um
    if (!requiredRoles) {
      return true;
    }

    // 3 -> caso contrário, vamos pegar o usuário atual
    const { user } = context.switchToHttp().getRequest();

    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    const hasRequiredRole = requiredRoles.some((role) => user.role === role);

    if (!hasRequiredRole) {
      throw new ForbiddenException('Insufficient permission');
    }

    return true;
  }
}
