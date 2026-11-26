const { createClient }  = require('redis');
const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'frame-trade-crack-57983.db.redis.io',
        port: 18084
    }
});

module.exports = redisClient;