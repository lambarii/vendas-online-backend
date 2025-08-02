import { Body, Controller, Post } from '@nestjs/common';
import type { CreateUserDto } from './dtos/createUser.dto';

@Controller('user')
export class UserController {
  @Post()
  // eslint-disable-next-line @typescript-eslint/require-await
  async createUser(@Body() createUser: CreateUserDto) {
    return {
      ...createUser,
      password: undefined,
    };
  }
}
