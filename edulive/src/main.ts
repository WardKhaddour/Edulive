import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { WebsocketAdapter } from './modules/live-course/adapters/websocket.adapter'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.enableCors({
    allowedHeaders: '*',
    methods: 'GET',
    credentials: true,
    origin: [
      'http://localhost:5173',
      'http://localhost:4173',
      'https://edulive.vercel.app',
    ],
  })
  app.useWebSocketAdapter(
    new WebsocketAdapter(app, {
      origin: [
        'http://localhost:5173',
        'http://localhost:4173',
        'https://edulive.vercel.app',
      ],
    }),
  )
  await app.listen(process.env.PORT || 3000)
}
bootstrap()
