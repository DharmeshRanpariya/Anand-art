import { Module } from '@nestjs/common';
import { DesignService } from './design.service';
import { DesignController } from './design.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Design, DesignsSchema } from './entities/design.entity';
import { ColorModule } from 'src/color/color.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Design.name, schema: DesignsSchema }]),
    ColorModule,
  ],
  controllers: [DesignController],
  providers: [DesignService],
})
export class DesignModule {}
