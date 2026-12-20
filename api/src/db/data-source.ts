import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm'
import dotenv from 'dotenv'
import { DataSource, DataSourceOptions } from 'typeorm'
import { User } from '../user/entities/user.entity'
import { RefreshToken } from '../auth/entities/refresh-token.entity'
import { EmailVerificationChallenge } from '../auth/entities/email-verification-challenge.entity'
import { Driver } from '../driver/entities/driver.entity'
import { Ride } from '../ride/entities/ride.entity'

dotenv.config()


export const typeOrmAsyncConfig: TypeOrmModuleAsyncOptions = {
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (config: ConfigService) => ({
        type: 'postgres',
        host: config.getOrThrow<string>('DB_HOST'),
        port: config.getOrThrow<number>('DB_PORT'),
        username: config.getOrThrow<string>('DB_USERNAME'),
        password: config.getOrThrow<string>('DB_PASSWORD'),
        database: config.getOrThrow<string>('DB_NAME'),
        autoLoadEntities:true,
        synchronize: false,
        migrations: ['dist/db/migrations/*.js']
    })
}

export const dataSourceOptions: DataSourceOptions = {
    type: 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    entities: [
        User,RefreshToken,EmailVerificationChallenge,Driver,Ride
    ],
    synchronize: false,
    migrations: ['dist/db/migrations/*.js']
}

const dataSource = new DataSource(dataSourceOptions)
export default dataSource