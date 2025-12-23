import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
  ) {}

  findByEmail(email: string) {
    return this.usersRepo.findOne({ where: { email } });
  }
  
  findAll() {
  return this.usersRepo.find({
    order: { createdAt: "DESC" },
  });
}

  create(data: { email: string; fullName: string; passwordHash: string }) {
    const user = this.usersRepo.create({ ...data });
    return this.usersRepo.save(user);
  }
}
