import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Vepari } from 'src/vepari/entities/vepari.entity';

@Schema({ timestamps: true })
export class OrderItem {
  @Prop()
  color: string;

  @Prop()
  pices: string;

  @Prop()
  delivered_qua: number;

  @Prop()
  pending_qua: number;
}

export const OrderItemSchema = SchemaFactory.createForClass(OrderItem);

@Schema({ timestamps: false })
export class Order {
  @Prop()
  delivered: number;

  @Prop()
  pending: number;

  @Prop()
  status: string;

  @Prop()
  design_name: string;

  @Prop()
  total_anount: number;

  @Prop({ type: Types.ObjectId, ref: 'Vepari' })
  vepari_id: Vepari;

  @Prop({ type: [OrderItem] })
  order_items: OrderItem[];
}

export const OrderSchema = SchemaFactory.createForClass(Order);
export type OrderDocument = Order & Document;
