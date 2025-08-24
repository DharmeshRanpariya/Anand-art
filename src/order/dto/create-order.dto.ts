export class CreateOrderItems {
    color: string;
    pices: string;
    
}

export class CreateOrderDto {
  design_name: string;
  total_anount: number;
  vepari_id: string;
  order_items: CreateOrderItems[];
}
