import fastify from 'fastify'
import compress from 'fastify-compress'
import cors from 'fastify-cors'

const app = fastify({ logger: true })

app.register(cors, { origin: false })
app.register(compress, { global: true })

app.setErrorHandler((error, request, reply) =>{
    const statusCode = reply.status ? reply.status : 500
    reply.code(Number(statusCode)).send({
        error: error.validation,
        message: error.message
    })
})

export default app