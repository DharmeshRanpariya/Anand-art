import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Order } from './entities/order.entity';
import { Model } from 'mongoose';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<Order>,
  ) {}

  create(createOrderDto: CreateOrderDto) {
    const totalPending = createOrderDto.order_items.reduce((sum, item) => {
      return sum + parseInt(item.pices, 10);
    }, 0);
    const createOrder = new this.orderModel({
      delivered: 0,
      pending: totalPending,
      status: 'Active',
      design_name: createOrderDto.design_name,
      total_anount: createOrderDto.total_anount,
      vepari_id: createOrderDto.vepari_id,
      order_items: createOrderDto.order_items.map((item) => ({
        color: item.color,
        pices: item.pices,
        delivered_qua: 0,
        pending_qua: parseInt(item.pices, 10),
      })),
    });
    return createOrder.save();
  }

  findAll() {
    return `This action returns all order`;
  }

  findOne(id: number) {
    return `This action returns a #${id} order`;
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return `This action updates a #${id} order`;
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }
}
