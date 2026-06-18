import { Injectable, ConflictException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateRatingDto) {
    // Check if store exists
    const store = await this.prisma.store.findUnique({ where: { id: dto.storeId } });
    if (!store) throw new NotFoundException('Store not found');

    // Try to create the rating (Prisma will throw an error if the unique constraint is violated)
    try {
      return await this.prisma.rating.create({
        data: {
          userId,
          storeId: dto.storeId,
          rating: dto.rating,
        },
      });
    } catch (error) {
      if (error.code === 'P2002') { // Prisma code for Unique Constraint Violation
        throw new ConflictException('You have already rated this store. Please update your existing rating instead.');
      }
      throw error;
    }
  }

  async update(userId: number, ratingId: number, dto: UpdateRatingDto) {
    // Find the rating first
    const existingRating = await this.prisma.rating.findUnique({ where: { id: ratingId } });
    if (!existingRating) throw new NotFoundException('Rating not found');

    // Ensure the user trying to update it actually owns it
    if (existingRating.userId !== userId) {
      throw new ForbiddenException('You can only update your own ratings');
    }

    return this.prisma.rating.update({
      where: { id: ratingId },
      data: { rating: dto.rating },
    });
  }
}