import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Ride } from "../../ride/entities/ride.entity";

@Entity('drivers')
export class Driver {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column()
    profileImageUrl: string;

    @Column()
    carImageUrl: string;

    @Column()
    carSeats: number;

    @Column({type:'decimal',default:0})
    rating: number;

    @OneToMany(() => Ride, ride => ride.driver)
    rides:Ride[];

    @CreateDateColumn()
    createdAt: Date;


}
