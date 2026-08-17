import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from '../src/app/app.controller';
import { AppService } from '../src/app/app.service';
import { UsersModule } from '../src/users/users.module';
import { ReportsModule } from '../src/reports/reports.module';
import { User } from '../src/users/users.entity';
import { Report } from '../src/reports/reports.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [User, Report],
      synchronize: true,
    }),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}