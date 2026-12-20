import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRideDto } from './dto/create-ride.dto';
import { UpdateRideDto } from './dto/update-ride.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Ride } from './entities/ride.entity';
import { Repository } from 'typeorm';
import { UserService } from '../user/user.service';
import { DriverService } from '../driver/driver.service';

@Injectable()
export class RideService {
  constructor(
    @InjectRepository(Ride)
    private rideRepo: Repository<Ride>,
    private userService:UserService,
    private driverService: DriverService
  ){}
  async create(dto: CreateRideDto,userId:string) {
    const user = await this.userService.findOne(userId)
    if(!user) throw new NotFoundException('User not found')
    const driver = await this.driverService.findOne(dto.driverId)
    if(!driver) throw new NotFoundException('Driver does not exist')
    const ride = this.rideRepo.create({
      originAddress: dto.originAddress,
      destinationAddress: dto.destinationAddress,
      originLatitude: dto.originLatitude,
      originLongitude: dto.originLongitude,
      destinationLatitude: dto.destinationLatitude,
      destinationLongitude: dto.destinationLongitude,
      rideTime: dto.rideTime,
      farePrice: dto.farePrice,
      paymentStatus: dto.paymentStatus,
      driver,
      user,
    });
      return this.rideRepo.save(ride);
  }

  findAll() {
    return this.rideRepo.find({order:{createdAt:"DESC"}});
  }

  findOne(id: string) {
    return this.rideRepo.findOneBy({id});
  }

  update(id: string, updateRideDto: UpdateRideDto) {
    return this.rideRepo.update(id,updateRideDto);
  }

  remove(id: string) {
    return  this.rideRepo.delete(id);
  }
}
