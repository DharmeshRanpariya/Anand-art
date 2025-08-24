import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Color } from 'src/color/entities/color.entity';

@Schema({ timestamps: true })
export class ColorStock {
  @Prop({ lowercase: true, trim: true })
  name: string;

  @Prop()
  stock: number;
}

export const ColorStockSchema = SchemaFactory.createForClass(ColorStock);

@Schema({ timestamps: true })
export class Design {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  name: string;

  @Prop()
  endDate: Date;

  @Prop({ type: [ColorStock] })
  stock: ColorStock[];

  @Prop()
  totalStock: number;

  @Prop()
  status: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Color' }] })
  colors: Types.ObjectId[];
}

export const DesignsSchema = SchemaFactory.createForClass(Design);
export type DesignDocument = Design & Document;
