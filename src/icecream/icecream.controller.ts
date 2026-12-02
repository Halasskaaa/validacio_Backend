import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IcecreamService } from './icecream.service.js';
import { CreateIcecreamDto } from './dto/create-icecream.dto.js';
import { UpdateIcecreamDto } from './dto/update-icecream.dto.js';

@Controller('icecream')
export class IcecreamController {
  constructor(private readonly icecreamService: IcecreamService) {}

  @Post()
  create(@Body() createIcecreamDto: CreateIcecreamDto) {
    return this.icecreamService.create(createIcecreamDto);
  }

  @Get()
  findAll() {
    return this.icecreamService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.icecreamService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateIcecreamDto: UpdateIcecreamDto) {
    return this.icecreamService.update(+id, updateIcecreamDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.icecreamService.remove(+id);
  }
}
