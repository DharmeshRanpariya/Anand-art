import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Design } from 'src/design/entities/design.entity';

@Schema({ timestamps: true })
export class Color {
  @Prop({ required: true, lowercase: true, trim: true })
  name: string;

  @Prop()
  stock: number;

  @Prop({ type: Types.ObjectId, ref: 'Design' })
  designId: Design;
}

export const ColorSchema = SchemaFactory.createForClass(Color);
export type ColorDocument = Color & Document;
