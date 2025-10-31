import { User } from 'src/auth/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum Status {
  PLANNED = 'planned',
  ACTIVE = 'active',
  FINISHED = 'finished',
  ARCHIVED = 'archived',
}

export enum Role {
  USER = 'user',
  ADMIN = 'admin',
}

// cada viagem tem: o seu identificador único (id), um nome específico, uma breve descrição, uma data de início e uma data de fim, o seu valor, e o estado dela no momento.

// no MongoDB, os documentos são identificados através do um documentID (_id), que é criado automaticamente. A mesma coisa aqui: toda vez que formos criar uma entidade Trip, é preciso exitir uma chave primária que vai determinar que aquela identidade é única (é o id único dessa determinada coluna, basicamente)

@Entity()
export class Trip {
  // cria automaticamente uma coluna que representa um id único para a tabela
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  // toda vez que criarmos uma nova Trip, ele vai automaticamente colocar a data em que ela foi criada
  @CreateDateColumn()
  createdDate: Date;

  // toda vez que atualizarmos uma Trip existente, ele vai automaticamente colocar a data em que ela foi atualizada
  @UpdateDateColumn()
  updatedDate: Date;

  @ManyToOne(() => User, (user) => user.trips)
  username: User;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column()
  price: number;

  @Column({
    type: 'enum',
    enum: Status,
    default: Status.PLANNED,
  })
  status: Status;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.USER,
  })
  role: Role;
}
