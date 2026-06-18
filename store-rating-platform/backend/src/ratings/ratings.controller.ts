import { Controller, Post, Put, Body, Param, UseGuards } from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { GetUser } from '../common/decorators/get-user.decorator';

@UseGuards(JwtAuthGuard, RolesGuard) // Protect these routes
@Roles('USER') // Only normal users can submit ratings! Admin/Owner cannot.
@Controller('ratings')
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) {}

  @Post()
  create(@GetUser() user: any, @Body() createRatingDto: CreateRatingDto) {
    // Pass the logged-in user's ID to the service
    return this.ratingsService.create(user.id, createRatingDto);
  }

  @Put(':id')
  update(
    @GetUser() user: any,
    @Param('id') id: string,
    @Body() updateRatingDto: UpdateRatingDto,
  ) {
    return this.ratingsService.update(user.id, +id, updateRatingDto);
  }
}