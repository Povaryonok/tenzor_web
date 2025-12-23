import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm";


@Entity("subscriptions")
export class Subscription {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  userId: string;

  @Column()
  plan: string; // basic / pro / enterprise

  @Column({ default: "active" })
  status: string; // active / canceled / pending

  @CreateDateColumn()
  createdAt: Date;


}
