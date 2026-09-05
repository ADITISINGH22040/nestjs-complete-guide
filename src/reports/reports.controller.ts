import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { createReportDto } from './dtos/create-report.dto';
import { ReportsService } from './reports.service';
import { AuthGuard } from '../guards/authguard';

@Controller('reports')

export class ReportsController {
    constructor(private reportsService: ReportsService) {}
    @Post()
    @UseGuards(AuthGuard)
    createReport(@Body() body:createReportDto){
        return this.reportsService.create(body);

    }

}

