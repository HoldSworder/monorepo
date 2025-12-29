import { redisStore } from 'cache-manager-redis-yet'

export default {
  // 服务基本配置
  SERVICE_CONFIG: {
    // 端口
    port: 3000,
    // 静态文件路径 localhost:3000/static/upload/xxx.jpg
    uploadStaticSrc: 'upload'
  },

  // swagger 配置
  SWAGGER_CONFIG: {
    enableSwagger: true
  },

  // 数据库配置
  DATABASE_CONFIG: {
    type: 'mysql',
    host: 'router.qzran.cn',
    port: 9099,
    username: 'root',
    password: 'qzr.19960713',
    database: 'page',
    entities: ['dist/**/*.entity.js'],
    synchronize: true,
    charset: 'utf8mb4',
    logging: false
  },

  // JWT 配置
  JWT_CONFIG: {
    secret: 'qzrisgood', // 密钥
    signOptions: {
      expiresIn: '24h' // token 过期时效
    }
  },

  REDIS_CONFIG: {
    store: redisStore,
    socket: {
      host: 'router.qzran.cn',
      port: 9098
    },
    password: 'z86353534',
    isGlobal: true
  }
}
