import { Injectable } from '@nestjs/common';
import { CreateColorDto } from './dto/create-color.dto';
import { UpdateColorDto } from './dto/update-color.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Color } from './entities/color.entity';
import { Model, Types } from 'mongoose';

@Injectable()
export class ColorService {
  constructor(
    @InjectModel(Color.name) private readonly colorModel: Model<Color>,
  ) {}

  async create(createColorDto: CreateColorDto) {
    const createColor = new this.colorModel(createColorDto);
    return createColor.save();
  }

  async createMany(createColorsDto: CreateColorDto[]) {
    return this.colorModel.insertMany(createColorsDto);
  }

  async findAll(query: {
    designId?: string;
    name?: string;
    startDate?: string;
    endDate?: string;
  }) {
    const filter: any = {};

    if (query.designId) {
      filter.designId = new Types.ObjectId(query.designId);
    }

    if (query.name) {
      filter.name = { $regex: query.name, $options: 'i' };
    }

    if (query.startDate?.trim() || query.endDate?.trim()) {
      filter.createdAt = {};
      if (query.startDate?.trim()) {
        filter.createdAt.$gte = new Date(query.startDate);
      }
      if (query.endDate?.trim()) {
        filter.createdAt.$lte = new Date(query.endDate);
      }
    }
    return this.colorModel.find(filter).exec();
  }
}
