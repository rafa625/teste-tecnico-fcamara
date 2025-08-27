import app from './app'
import { serverConfig } from './config'

const server = app.listen(serverConfig.port, (err) => {
    if (err) {
        app.log.error(err)
        process.exit(1)
    }
})

export default server