import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { RefreshToken } from "../../auth/entities/refresh-token.entity";
import { EmailVerificationChallenge } from "../../auth/entities/email-verification-challenge.entity";
import { Ride } from "../../ride/entities/ride.entity";


export enum AuthProvider {
  LOCAL = 'local',
  GOOGLE = 'google',
}


@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({unique: true})
    email: string;

    @Index({unique:true})
    @Column({type:"varchar",nullable:true})
    googleId: string|null

    @Column({default: false})
    isEmailVerified: boolean;

    @Column({type:"varchar", nullable:true})
    pendingEmail: string|null;

    @Column({type:"enum", enum:AuthProvider, default:AuthProvider.LOCAL})
    provider: AuthProvider;

    @Column({ type: 'varchar',nullable: true})
    password: string|null;

    @Column({type:"varchar", nullable:true})
    stripeCustomerId: string|null;

    @OneToMany(() => RefreshToken, token => token.user)
    refreshTokens: RefreshToken[];

    @OneToMany(() => EmailVerificationChallenge, challenge => challenge.user)
    verificationChallenges: EmailVerificationChallenge[];

    @OneToMany(()=>Ride, ride => ride.user)
    rides: Ride[];

    @CreateDateColumn()
    createdAt: string;

    @UpdateDateColumn()
    updatedAt: string;

}
