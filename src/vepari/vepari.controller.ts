import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VepariService } from './vepari.service';
import { CreateVepariDto } from './dto/create-vepari.dto';
import { UpdateVepariDto } from './dto/update-vepari.dto';

@Controller('vepari')
export class VepariController {
  constructor(private readonly vepariService: VepariService) {}

  @Post()
  create(@Body() createVepariDto: CreateVepariDto) {
    return this.vepariService.create(createVepariDto);
  }

  @Get()
  findAll() {
    return this.vepariService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vepariService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVepariDto: UpdateVepariDto) {
    return this.vepariService.update(+id, updateVepariDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.vepariService.remove(+id);
  }
}
