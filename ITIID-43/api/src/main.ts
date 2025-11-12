import { NestFactory } from '@nestjs/core'; 
import { AppModule } from './app.module';
import { json, urlencoded } from 'body-parser';
import { networkInterfaces } from 'os';

const getLocalIp = () =>
  Object.values(networkInterfaces())
    .flat()
    .find(i => i?.family === 'IPv4' && !i.internal)?.address || 'localhost';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*',
    methods: ['GET','HEAD','PUT','PATCH','POST','DELETE','OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });


  app.use(json({ limit: '50mb' })); 
  app.use(urlencoded({ limit: '50mb', extended: true }));

  app.setGlobalPrefix('api/dsm43');

  const basePort = Number(process.env.PORT) || 3000;
  const maxAttempts = 3;

  for (let i = 0; i < maxAttempts; i++) {
    const tryPort = basePort + i;
    try {
      await app.listen(tryPort);
      console.log(`API corriendo en: http://${getLocalIp()}:${tryPort}`);
      return;
    } catch (err: any) {
      if (err?.code === 'EADDRINUSE') {
        console.warn(`Puerto ${tryPort} ocupado, intentando ${tryPort + 1}...`);
        if (i === maxAttempts - 1) throw err;
      } else {
        throw err;
      }
    }
  }
}

bootstrap().catch(err => {
  console.error('No se pudo iniciar la API:', err);
  process.exit(1);
});
