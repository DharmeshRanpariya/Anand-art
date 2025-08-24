import { PartialType } from '@nestjs/swagger';
import { CreateVepariDto } from './create-vepari.dto';

export class UpdateVepariDto extends PartialType(CreateVepariDto) {}
