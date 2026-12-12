import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../user/entities/user.entity";

@Entity('refresh-tokens')
@Index(['tokenHash'], {unique: true})
@Index(['userId'])
@Index(['familyId'])
export class RefreshToken{
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    tokenHash: string;

    @Column()
    userId: string;

    @Column()
    familyId: string;

    @Column({type:'timestamp'})
    expiresAt: Date;

    @Column({type: 'timestamp'})
    familyExpiresAt: Date;

    @Column({type: 'timestamp', nullable:true})
    usedAt: Date|null;

    @Column({type: 'timestamp', nullable:true})
    revokedAt: Date | null;

    @ManyToOne(() => User, user => user.refreshTokens, {onDelete:"CASCADE"})
    @JoinColumn()
    user: User;
}