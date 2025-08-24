import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDesignDto } from './dto/create-design.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Design } from './entities/design.entity';
import { Model } from 'mongoose';
import { ColorService } from 'src/color/color.service';
import { UpdateDesignDto } from './dto/update-design.dto';

@Injectable()
export class DesignService {
  constructor(
    @InjectModel(Design.name) private readonly designModel: Model<Design>,
    private readonly colorServices: ColorService,
  ) {}

  async createDesign(createDesignDto: CreateDesignDto) {
    const existing = await this.designModel.findOne({
      name: createDesignDto.name,
    });
    if (existing) {
      throw new BadRequestException(
        `Design with name "${createDesignDto.name}" already exists`,
      );
    }
    const colors = createDesignDto.colors || [];
    const totalStock = colors.reduce(
      (acc, color) => acc + (color.stock || 0),
      0,
    );
    const design = await this.designModel.create({
      name: createDesignDto.name,
      endDate: null,
      stock: colors.map((color) => ({
        name: color.name,
        stock: color.stock,
      })),
      totalStock,
      status: 'Active',
      colors: [],
    });

    const createdColors = await this.colorServices.createMany(
      colors.map((color) => ({
        designId: design._id,
        name: color.name,
        stock: color.stock,
      })),
    );

    design.colors = createdColors.map((color) => color._id);
    await design.save();

    return design;
  }

  async findAll() {
    return this.designModel.find().populate('colors').exec();
  }

  async findById(id: string) {
    const design = await this.designModel
      .findById(id)
      .populate('colors')
      .exec();
    if (!design) {
      throw new NotFoundException(`Design with ID "${id}" not found`);
    }
    return design;
  }

  async updateDesign(id: string, updateDesignDto: UpdateDesignDto) {
    const design = await this.designModel.findById(id).exec();
    if (!design) {
      throw new NotFoundException(`Design with ID "${id}" not found`);
    }

    updateDesignDto.colors.forEach((newColor) => {
      const existingStock = design.stock.find(
        (stock) => stock.name === newColor.name,
      );

      if (existingStock) {
        existingStock.stock = newColor.stock;
      } else {
        design.stock.push({
          name: newColor.name,
          stock: newColor.stock,
        });
      }
    });

    design.totalStock = design.stock.reduce(
      (acc, color) => acc + (color.stock || 0),
      0,
    );

    const createdColors = await this.colorServices.createMany(
      updateDesignDto.colors.map((color) => ({
        designId: design._id,
        name: color.name,
        stock: color.stock,
      })),
    );

    design.colors.push(...createdColors.map((color) => color._id));

    await design.save();

    return design;
  }
}
