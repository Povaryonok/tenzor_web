import { Controller, Get, Post, Body, UseGuards, Req } from "@nestjs/common";
import { InquiriesService } from "./inquiries.service";
import { CreateInquiryDto } from "./dto/create-inquiry.dto";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("inquiries")
export class InquiriesController {
  constructor(private readonly inquiriesService: InquiriesService) {}

 @Post()
  create(@Body() dto: CreateInquiryDto) {
    return this.inquiriesService.create(dto, null);
  }

@Get("my")
  @UseGuards(JwtAuthGuard)
  findMy(@Req() req: any) {
    const userId = req.user.sub;
    return this.inquiriesService.findByUser(userId);
  }

  @Get("admin")
  @UseGuards(JwtAuthGuard)
  async findAllForAdmin() {
    const inquiries = await this.inquiriesService.findAll();
    console.log("ADMIN /inquiries/admin ->", inquiries.length, "items");
    return inquiries;
  }
}
