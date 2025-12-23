import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inquiry } from './inquiry.entity';
import { CreateInquiryDto } from './dto/create-inquiry.dto';

@Injectable()
export class InquiriesService {
  constructor(
    @InjectRepository(Inquiry)
    private readonly inquiriesRepo: Repository<Inquiry>,
  ) {}

  async create(dto: CreateInquiryDto, userId: string | null) {
  const inquiry = this.inquiriesRepo.create({
    ...dto,
    userId,
    status: "new",
  });
  return this.inquiriesRepo.save(inquiry);
}

findByUser(userId: string) {
  return this.inquiriesRepo.find({
    where: { userId },
    order: { createdAt: "DESC" },
  });
}

  findAll() {
    return this.inquiriesRepo.find({
      order: { createdAt: "DESC" },
    });
  }
}
