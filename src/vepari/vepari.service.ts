import { Injectable } from '@nestjs/common';
import { CreateVepariDto } from './dto/create-vepari.dto';
import { UpdateVepariDto } from './dto/update-vepari.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Vepari } from './entities/vepari.entity';
import { Model } from 'mongoose';

@Injectable()
export class VepariService {
  constructor(
    @InjectModel(Vepari.name) private readonly vepariModel: Model<Vepari>,
  ) {}

  create(createVepariDto: CreateVepariDto) {
    const createVepari = new this.vepariModel(createVepariDto);
    return createVepari.save();
  }

  findAll() {
    return `This action returns all vepari`;
  }

  findOne(id: number) {
    return `This action returns a #${id} vepari`;
  }

  update(id: number, updateVepariDto: UpdateVepariDto) {
    return `This action updates a #${id} vepari`;
  }

  remove(id: number) {
    return `This action removes a #${id} vepari`;
  }
}
