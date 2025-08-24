export class CreateColorDto {
  name: string;
  stock: number;
}

export class CreateDesignDto {
  name: string;
  colors: CreateColorDto[];
}
