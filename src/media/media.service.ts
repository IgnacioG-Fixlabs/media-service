import {Injectable, Logger, NotFoundException, OnModuleInit} from '@nestjs/common';
import { CreateMediaDto } from './dto/create-media.dto';
import { PrismaClient } from "generated/prisma";
import {PaginationDto} from "../common/dto/pagination.dto";
@Injectable()
export class MediaService extends PrismaClient implements OnModuleInit {
    private readonly logger = new Logger(MediaService.name);
    onModuleInit() {
        this.$connect();
        this.logger.log('Database connection established');
    }

    create(createMediaDto: CreateMediaDto) {
        return this.media.create({
            data: createMediaDto,
        });
    }

  async findAll(pagination: PaginationDto) {
        const { page = 1, limit = 10 } = pagination;
        const totalPage = await this.media.count()
      const lastPage = Math.ceil(totalPage / limit);
        return {
            data: await this.media.findMany({
                skip: (page - 1) * limit,
                take: limit,
            }),
            meta: {
                total: totalPage,
                page,
                limit,
                totalPages: lastPage,
            },
        }
  }

  async findOne(id: number) {
        const product = await this.media.findUnique({ where: { id } });
        if (!product) {
            throw new NotFoundException(`Product with id ${id} not found`);
        }
        return product;
  }
}
