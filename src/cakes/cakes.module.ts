import { Module } from '@nestjs/common';
import { CakesService } from './cakes.service.js';
import { CakesController } from './cakes.controller.js';

@Module({
  controllers: [CakesController],
  providers: [CakesService],
})
export class CakesModule {}
