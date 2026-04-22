import { Controller, Get, Param, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { IsNotEmpty, IsString } from 'class-validator';

class GetUsersDto {
    @IsString()
    @IsNotEmpty()
    email : string
}

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {} 

    @Get()
    findAll(@Query() query: GetUsersDto) :any {
        return this.usersService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: number) :any {
        return this.usersService.findOne(id);
    }
}
