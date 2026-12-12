import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { RefreshToken } from "../../auth/entities/refresh-token.entity";
import { EmailVerificationChallenge } from "../../auth/entities/email-verification-challenge.entity";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({unique: true})
    email: string;

    @Column({default: false})
    isEmailVerified: boolean;

    @Column({type:"varchar", nullable:true})
    pendingEmail: string|null;

    @Column()
    password: string;

    @OneToMany(() => RefreshToken, token => token.user)
    refreshTokens: RefreshToken[];

    @OneToMany(() => EmailVerificationChallenge, challenge => challenge.user)
    verificationChallenges: EmailVerificationChallenge[];

    @CreateDateColumn()
    createdAt: string;

    @UpdateDateColumn()
    updatedAt: string;

}
