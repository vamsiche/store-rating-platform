import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateStoreDto) {
    // 1. Verify the assigned owner actually exists and is a STORE_OWNER
    const owner = await this.prisma.user.findUnique({ where: { id: dto.ownerId } });
    if (!owner) throw new NotFoundException('Owner not found');
    if (owner.role !== 'STORE_OWNER') {
      throw new BadRequestException('The assigned user must have the STORE_OWNER role');
    }

    // 2. Create the store
    return this.prisma.store.create({
      data: {
        name: dto.name,
        email: dto.email,
        address: dto.address,
        ownerId: dto.ownerId,
      },
    });
  }

  async findAll(page: number = 1, limit: number = 10, search?: string) {
    const skip = (page - 1) * limit;

    // Search by name or address
    const where: Prisma.StoreWhereInput = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { address: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    const [stores, total] = await Promise.all([
      this.prisma.store.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          ratings: true, // Include ratings to calculate averages on the frontend
          owner: { select: { name: true, email: true } }, // Include owner details
        },
      }),
      this.prisma.store.count({ where }),
    ]);

    return {
      data: stores,
      meta: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) },
    };
  }
}