import {
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UsersService } from "../users/users.service";
import * as bcrypt from "bcrypt";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

async register(dto: any) {
  const hash = await bcrypt.hash(dto.password, 10);

  const user = await this.usersService.create({
    fullName: dto.fullName,
    email: dto.email,
    passwordHash: dto.password,
  });

  return this.buildLoginResponse(user);
}

  async validateUser(email: string, password: string): Promise<any> {
  const user = await this.usersService.findByEmail(email);
  if (!user) {
    throw new UnauthorizedException("Неверный email или пароль");
  }

  const isValid = await bcrypt.compare(
    password,
    (user as any).passwordHash,
  );

  if (!isValid) {
    throw new UnauthorizedException("Неверный email или пароль");
  }

  return user;
}

  async login(user: any) {
    return this.buildLoginResponse(user);
  }

  private buildLoginResponse(user: any) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role ?? "user",
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        role: user.role ?? "user",
      },
    };
  }
}
