module.exports = {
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
    },
    migrations: {
        extension: 'ts',
        tableName: 'migrations',
    },
    seeds: {
        extension: 'ts',
        directory: './seeds/'
    }
}