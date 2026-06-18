import { Controller, Get, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { GetUser } from '../common/decorators/get-user.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('admin')
  @Roles('ADMIN') // Only Admins
  getAdminStats() {
    return this.dashboardService.getAdminDashboard();
  }

  @Get('owner')
  @Roles('STORE_OWNER') // Only Store Owners
  getOwnerStats(@GetUser() user: any) {
    return this.dashboardService.getOwnerDashboard(user.id);
  }
}