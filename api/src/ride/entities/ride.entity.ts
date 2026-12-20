import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Driver } from "../../driver/entities/driver.entity";
import { User } from "../../user/entities/user.entity";

@Entity('rides')
export class Ride {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    originAddress: string;

    @Column()
    destinationAddress: string;

    @Column({type:"decimal"})
    originLatitude: number;

    @Column({type:"decimal"})
    originLongitude: number;

    @Column({type:"decimal"})
    destinationLatitude: number;

    @Column({type:"decimal"})
    destinationLongitude: number;

    @Column()
    rideTime: number;

    @Column({type:"decimal"})
    farePrice: number;

    @Column()
    paymentStatus: string;

    @ManyToOne(() => Driver, driver => driver.rides, {onDelete:"CASCADE"})
    @JoinColumn()
    driver: Driver;

    @ManyToOne(() => User, user => user.rides, {onDelete:'CASCADE'})
    @JoinColumn()
    user: User;

    @CreateDateColumn()
    createdAt: Date;

}
