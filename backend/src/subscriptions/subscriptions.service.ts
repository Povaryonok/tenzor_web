import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Subscription } from "./subscription.entity";
import { CreateSubscriptionDto } from "./dto/create-subscription.dto";

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(Subscription)
    private readonly repo: Repository<Subscription>,
  ) {}

  create(userId: string, dto: CreateSubscriptionDto) {
    const sub = this.repo.create({
      userId,
      plan: dto.plan,
      status: "active",
    });
    return this.repo.save(sub);
  }

  findForUser(userId: string) {
    return this.repo.find({
      where: { userId },
      order: { createdAt: "DESC" },
    });
  }

 findAll() {
  return this.repo.find({
    order: { createdAt: "DESC" },
  });
}


}
