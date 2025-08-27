import * as dotenv from 'dotenv'

dotenv.config()

export const apiConfig = {
    max_limit: Number(process.env.API_MAX_LIMIT_LIST || 100)
}

export const serverConfig = {
    port: Number(process.env.PORT || '3000'),
    isDev: process.env.NODE_ENV === 'production',
    address: process.env.HOST || '0.0.0.0'
}


export const dbDefault = {
    client: 'pg',
    connection: {
        host: process.env.DATABASE_HOSTNAME,
        database: process.env.DATABASE_NAME,
        user: process.env.DATABASE_USERNAME,
        password: process.env.DATABASE_PASSWORD,
        port: Number(process.env.DATABASE_PORT),
    },
    pool: {
        min: Number(process.env.DATABASE_POOL_MIN),
        max: Number(process.env.DATABASE_POOL_MAX)
    }
}