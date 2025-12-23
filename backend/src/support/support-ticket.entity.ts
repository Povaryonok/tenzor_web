import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity()
export class SupportTicket {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  userId: string;

  @Column()
  subject: string;

  @Column("text")
  message: string;

  @Column({ default: "open" })
  status: string; // "open" | "in_progress" | "closed"

  @CreateDateColumn()
  createdAt: Date;
}