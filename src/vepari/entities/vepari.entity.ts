import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Order } from 'src/order/entities/order.entity';

@Schema({ timestamps: true })
export class Vepari {
  @Prop({ required: true })
  name: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Order' }] })
  orders: Order[];
}

export const VepariSchema = SchemaFactory.createForClass(Vepari);
export type VepariDocument = Vepari & Document;
