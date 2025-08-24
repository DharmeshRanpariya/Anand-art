import { Module } from '@nestjs/common';
import { VepariService } from './vepari.service';
import { VepariController } from './vepari.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Vepari, VepariSchema } from './entities/vepari.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Vepari.name, schema: VepariSchema }]),
  ],
  controllers: [VepariController],
  providers: [VepariService],
})
export class VepariModule {}
