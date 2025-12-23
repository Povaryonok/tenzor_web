import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { SubscriptionsService } from "./subscriptions.service";
import { CreateSubscriptionDto } from "./dto/create-subscription.dto";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("subscriptions")
@UseGuards(JwtAuthGuard)
export class SubscriptionsController {
  constructor(private readonly subsService: SubscriptionsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateSubscriptionDto) {
    const userId = req.user.sub;
    return this.subsService.create(userId, dto);
  }

  @Get()
  listForUser(@Req() req: any) {
    const userId = req.user.sub;
    return this.subsService.findForUser(userId);
  }

  @Get("admin")
  async listForAdmin() {
    const subs = await this.subsService.findAll();
    console.log("ADMIN /subscriptions/admin ->", subs.length, "items");
    return subs;
  }
}
