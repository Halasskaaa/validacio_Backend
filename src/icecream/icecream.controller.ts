import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { IcecreamService } from './icecream.service.js';
import { CreateIcecreamDto } from './dto/create-icecream.dto.js';
import { UpdateIcecreamDto } from './dto/update-icecream.dto.js';

@Controller('icecream')
export class IcecreamController {
  constructor(private readonly icecreamService: IcecreamService) { }

  @Post()
  create(@Body() createIcecreamDto: CreateIcecreamDto) {
    return this.icecreamService.create(createIcecreamDto);
  }

  @Get()
  findAll() {
    return this.icecreamService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return this.icecreamService.findOne(+id);
    }
    catch {
      throw new NotFoundException("Nincs ilyen ID-jű fagyi az adatbázisban!");
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateIcecreamDto: UpdateIcecreamDto) {
    try {
      return this.icecreamService.update(+id, updateIcecreamDto);
    }
    catch {
      throw new NotFoundException("Nincs ilyen ID-jű fagyi az adatbázisban!");
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      return this.icecreamService.remove(+id);
    }
    catch {
      throw new NotFoundException("Nincs ilyen ID-jű fagyi az adatbázisban!");
    }
  }
}
