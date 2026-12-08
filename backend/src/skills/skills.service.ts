import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
import { QuerySkillsDto } from './dto/query-skills.dto';
import { AuthUser } from '../common/current-user.decorator';

const include = {
  owner: { select: { id: true, name: true, phone: true } },
  reviews: { select: { stars: true } },
} satisfies Prisma.SkillInclude;

@Injectable()
export class SkillsService {
  constructor(private prisma: PrismaService) {}

  private shape<T extends { reviews: { stars: number }[] }>(skill: T) {
    const { reviews, ...rest } = skill;
    const reviewCount = reviews.length;
    const avgRating = reviewCount
      ? Math.round((reviews.reduce((s, r) => s + r.stars, 0) / reviewCount) * 10) / 10
      : 0;
    return { ...rest, avgRating, reviewCount };
  }

  create(ownerId: string, dto: CreateSkillDto) {
    return this.prisma.skill
      .create({ data: { ...dto, ownerId }, include })
      .then((s) => this.shape(s));
  }

  async findAll(q: QuerySkillsDto) {
    const where: Prisma.SkillWhereInput = {};
    if (q.city) where.city = { contains: q.city, mode: 'insensitive' };
    if (q.area) where.area = { contains: q.area, mode: 'insensitive' };
    if (q.category) where.category = { contains: q.category, mode: 'insensitive' };
    if (q.search) {
      where.OR = [
        { title: { contains: q.search, mode: 'insensitive' } },
        { category: { contains: q.search, mode: 'insensitive' } },
        { description: { contains: q.search, mode: 'insensitive' } },
      ];
    }
    const skills = await this.prisma.skill.findMany({
      where,
      include,
      orderBy: { createdAt: 'desc' },
      take: q.limit ?? 50,
    });
    return skills.map((s) => this.shape(s));
  }

  async findOne(id: string) {
    const skill = await this.prisma.skill.findUnique({ where: { id }, include });
    if (!skill) throw new NotFoundException('Skill not found');
    return this.shape(skill);
  }

  async update(id: string, user: AuthUser, dto: UpdateSkillDto) {
    const skill = await this.prisma.skill.findUnique({ where: { id } });
    if (!skill) throw new NotFoundException('Skill not found');
    if (skill.ownerId !== user.id) throw new ForbiddenException('You can only edit your own skills');
    const updated = await this.prisma.skill.update({ where: { id }, data: dto, include });
    return this.shape(updated);
  }

  async remove(id: string, user: AuthUser) {
    const skill = await this.prisma.skill.findUnique({ where: { id } });
    if (!skill) throw new NotFoundException('Skill not found');
    if (skill.ownerId !== user.id && user.role !== 'ADMIN') {
      throw new ForbiddenException('You can only delete your own skills');
    }
    await this.prisma.skill.delete({ where: { id } });
    return { deleted: true };
  }
}
