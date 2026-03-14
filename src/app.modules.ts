import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import databaseConfig from '@infrastructure/config/database.config';
import appConfig from '@infrastructure/config/app.config';
import queueConfig from '@infrastructure/config/queue.config';
import { TypeOrmModule } from '@infrastructure/database/typeorm.module';
import { QueueModule } from '@infrastructure/queue/queue.module';
import { LogModule } from '@presentation/modules/log.module';
import { IssueModule } from '@presentation/modules/issue.module';
import { IncidentModule } from '@presentation/modules/incident.module';
import { HealthModule } from '@presentation/modules/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [databaseConfig, appConfig, queueConfig],
    }),

    EventEmitterModule.forRoot(),

    TypeOrmModule,

    QueueModule,

    LogModule,
    IssueModule,
    IncidentModule,
    HealthModule,
  ],
})
export class AppModule {}