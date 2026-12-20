import { Injectable } from '@nestjs/common';
import { CreateDriverDto } from './dto/create-driver.dto';
import { UpdateDriverDto } from './dto/update-driver.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Driver } from './entities/driver.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DriverService {
  constructor(
    @InjectRepository(Driver)
    private driverRepo: Repository<Driver>
  ){}

  create(dto: CreateDriverDto) {
    return this.driverRepo.save(this.driverRepo.create(dto))
  }

  findAll() {
    return this.driverRepo.find({order:{createdAt:"DESC"}});
  }

  findOne(id: string) {
    return this.driverRepo.findOneBy({id});
  }

  update(id: string, dto: UpdateDriverDto) {
    return this.driverRepo.update(id,dto);
  }

  remove(id: string) {
    return this.driverRepo.delete(id);
  }
}
