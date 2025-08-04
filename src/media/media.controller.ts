import {Controller,ParseIntPipe} from '@nestjs/common';
import { MediaService } from './media.service';
import { CreateMediaDto } from './dto/create-media.dto';
import {PaginationDto} from "../common/dto/pagination.dto";
import {MessagePattern, Payload} from "@nestjs/microservices";

@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}
    @MessagePattern({ cmd: 'create' })
  create(@Payload() createMediaDto: CreateMediaDto) {
    return this.mediaService.create(createMediaDto);
  }
  @MessagePattern({ cmd: 'index' })
  findAll(@Payload() paginationDto: PaginationDto) {
    return this.mediaService.findAll(paginationDto);
  }
  @MessagePattern({ cmd: 'id' })
  findOne(@Payload('id', ParseIntPipe) id: number) {
    return this.mediaService.findOne(id);
  }
}
