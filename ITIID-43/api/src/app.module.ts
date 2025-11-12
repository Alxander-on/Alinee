import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Empresa } from './empresa/entities/empresa.entity';
import { EmpresaModule } from './empresa/empresa.module';
import { Incidente } from './incidentes/entities/incidente.entity';
import { IncidentesModule } from './incidentes/incidentes.module';
import { DatosRandom } from './datosrandom/entities/datosrandom.entity';
import { DatosRandomModule } from './datosrandom/datosrandom.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1234',
      database: 'dsm43',
  entities: [Empresa, Incidente, DatosRandom],
      synchronize: true,
      dropSchema: false,
      autoLoadEntities: true,
      logging: 'all',
      retryAttempts: 3,
      retryDelay: 3000,
      verboseRetryLog: true,
      logger: 'advanced-console'
    }),
    EmpresaModule,
    IncidentesModule,
    DatosRandomModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
