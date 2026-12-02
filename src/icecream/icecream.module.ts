import { Module } from '@nestjs/common';
import { IcecreamService } from './icecream.service.js';
import { IcecreamController } from './icecream.controller.js';

@Module({
  controllers: [IcecreamController],
  providers: [IcecreamService],
})
export class IcecreamModule {}
