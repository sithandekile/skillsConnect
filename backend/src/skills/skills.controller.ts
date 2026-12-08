import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { CurrentUser, AuthUser } from '../common/current-user.decorator';
import { SkillsService } from './skills.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
import { QuerySkillsDto } from './dto/query-skills.dto';

@Controller('skills')
export class SkillsController {
  constructor(private skills: SkillsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('WORKER')
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateSkillDto) {
    return this.skills.create(user.id, dto);
  }

  @Get()
  findAll(@Query() query: QuerySkillsDto) {
    return this.skills.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.skills.findOne(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @CurrentUser() user: AuthUser, @Body() dto: UpdateSkillDto) {
    return this.skills.update(id, user, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string, @CurrentUser() user: AuthUser) {
    return this.skills.remove(id, user);
  }
}
