import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CompaniesModule } from './companies/companies.module';
import { MembershipsModule } from './memberships/memberships.module';
import { WaterLogsModule } from './water-logs/water-logs.module';
import { LeaderboardModule } from './leaderboard/leaderboard.module';
import { AchievementsModule } from './achievements/achievements.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [AuthModule, UsersModule, CompaniesModule, MembershipsModule, WaterLogsModule, LeaderboardModule, AchievementsModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
