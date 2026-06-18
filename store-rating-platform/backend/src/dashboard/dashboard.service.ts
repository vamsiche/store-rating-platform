import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getAdminDashboard() {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.store.count(),
      this.prisma.rating.count(),
    ]);

    return { totalUsers, totalStores, totalRatings };
  }

  async getOwnerDashboard(ownerId: number) {
    // Find all stores owned by this user, including the ratings and the user who made the rating
    const stores = await this.prisma.store.findMany({
      where: { ownerId },
      include: {
        ratings: {
          include: {
            user: { select: { id: true, name: true, email: true } }, // Get the user who rated
          },
          orderBy: { createdAt: 'desc' }
        },
      },
    });

    // Calculate the average rating for each store
    const storeStats = stores.map(store => {
      const totalRatings = store.ratings.length;
      const sumRatings = store.ratings.reduce((acc, curr) => acc + curr.rating, 0);
      const averageRating = totalRatings > 0 ? (sumRatings / totalRatings).toFixed(1) : 0;

      return {
        storeId: store.id,
        storeName: store.name,
        address: store.address,
        averageRating: Number(averageRating),
        totalRatings,
        recentRatings: store.ratings, // Includes the users who rated
      };
    });

    return { stores: storeStats };
  }
}