import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { AuthProvider, User } from './entities/user.entity';
import { Repository } from 'typeorm';
import bcrypt from 'bcryptjs'
import { UpdateProfileDTO } from './dto/update-profile.dto';



@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>
  ){}


  async create(dto: CreateUserDto) {
    const email = dto.email.trim().toLowerCase()
    const existingUser = await this.userRepo.findOneBy({email})
    if(existingUser?.isEmailVerified) throw new ConflictException('User already exists')
    
    try {
      const pass = await bcrypt.hashSync(dto.password, 12)
      const savedUser =  existingUser ?  await this.userRepo.save({...existingUser, name:dto.name, email,password:pass})
      :
      await this.userRepo.save(this.userRepo.create({...dto,email,password:pass}))
      return savedUser
    } catch (error) {
      console.log(error)
      throw new InternalServerErrorException('Unable to proceed further at the moment')
    }
  }

  saveUser(user: User) : Promise<User> {
    return this.userRepo.save(user);
  }
  findAll() {
    return this.userRepo.find({order:{createdAt: "DESC"}});
  }

  findOne(id: string) {
    return this.userRepo.findOneBy({id});
  }
  findByEmail(email:string){
    return this.userRepo.findOneBy({email})
  }
  findByGoogleId(id:string){
    return this.userRepo.findOne({where:{googleId:id,provider:AuthProvider.GOOGLE}})
  }

  async findProfile(id:string):Promise<Partial<User>>{
    const user = await this.userRepo.findOne({where:{id},select:{
      id:true,
      name:true,
      email:true
    }})

    if(!user) throw new NotFoundException('User not found')

    return {
      id:user.id,
      name:user.name,
      email: user.email
    }
  }

  async update(id: string, dto: UpdateProfileDTO) {
    const name = dto.name.trim().toLowerCase();
    const changes: Partial<User> = {
      name
    } 

    if(dto.password){
      const password = await bcrypt.hashSync(dto.password, 12)
      changes.password = password
    }
    const updatedResult = await this.userRepo.update(id,changes)
    if(!updatedResult.affected) throw new NotFoundException('User not found')
    return this.findProfile(id)
  }

  remove(id: string) {
    return this.userRepo.delete(id);
  }
}
