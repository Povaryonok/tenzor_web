import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity("inquiries")
export class Inquiry {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  fullName: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  company?: string;

  @Column({ type: 'text' })
  message: string;

  @Column({ nullable: true })
  solutionType?: string;

  @Column({ default: 'new' })
  status: 'new' | 'in_progress' | 'done';

  @Column({ type: "uuid", nullable: true })
  userId: string | null;

  @CreateDateColumn()
  createdAt: Date;
}
