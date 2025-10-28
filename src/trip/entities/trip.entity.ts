import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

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

@Entity()
export class Trip {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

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
