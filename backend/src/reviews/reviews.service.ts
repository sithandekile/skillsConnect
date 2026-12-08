import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(skillId: string, giverId: string, dto: CreateReviewDto) {
    const skill = await this.prisma.skill.findUnique({ where: { id: skillId } });
    if (!skill) throw new NotFoundException('Skill not found');
    if (skill.ownerId === giverId) throw new BadRequestException('You cannot review your own skill');

    const existing = await this.prisma.review.findUnique({
      where: { skillId_giverId: { skillId, giverId } },
    });
    if (existing) throw new ConflictException('You have already reviewed this skill');

    return this.prisma.review.create({
      data: { stars: dto.stars, comment: dto.comment, skillId, giverId, receiverId: skill.ownerId },
      include: { giver: { select: { id: true, name: true } } },
    });
  }

  async findForSkill(skillId: string) {
    const skill = await this.prisma.skill.findUnique({ where: { id: skillId } });
    if (!skill) throw new NotFoundException('Skill not found');
    return this.prisma.review.findMany({
      where: { skillId },
      orderBy: { createdAt: 'desc' },
      include: { giver: { select: { id: true, name: true } } },
    });
  }
}
