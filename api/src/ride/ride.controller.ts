import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { RideService } from './ride.service';
import { CreateRideDto } from './dto/create-ride.dto';
import { UpdateRideDto } from './dto/update-ride.dto';

@Controller('ride')
export class RideController {
  constructor(private readonly rideService: RideService) {}

  @Post()
  create(@Body() dto: CreateRideDto, @Req() req: any) {
    return this.rideService.create(dto,req.user.id);
  }

  @Get()
  findAll() {
    return this.rideService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rideService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateRideDto) {
    return this.rideService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rideService.remove(id);
  }
}
