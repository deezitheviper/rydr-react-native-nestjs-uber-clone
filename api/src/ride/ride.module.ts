import { Module } from '@nestjs/common';
import { RideService } from './ride.service';
import { RideController } from './ride.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ride } from './entities/ride.entity';
import { UserModule } from '../user/user.module';
import { DriverModule } from '../driver/driver.module';

@Module({
  imports:[TypeOrmModule.forFeature([Ride]), UserModule,DriverModule],
  controllers: [RideController],
  providers: [RideService],
  exports:[RideService]
})
export class RideModule {}
