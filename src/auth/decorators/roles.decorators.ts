import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../entities/user.entity';

// essa constante serve como um identificador único para guardar e buscar as requisições de role como metadados para os route handlers.
export const ROLES_KEY = 'roles';

// o roles decorator marca a rota com as funções/roles que tem permissão para acessá-la -> marca as rotas com as roles que possuem permissão para acessá-las

// o roles guard vai ler esses metadados para checar se o usuário tem permissão para acessar a rota!
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
