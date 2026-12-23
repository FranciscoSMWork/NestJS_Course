import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { CoffeesService } from './coffees.service';


interface PaginationQuery {
    limit?: string;
    offset?: string;
}

@Controller('coffees')
export class CoffeesController {
    constructor(private readonly coffeesService: CoffeesService) {}

    @Get()
    findAll(@Query() paginationQuery : PaginationQuery) {
        const { limit, offset } = paginationQuery;
        return `This action returns all the coffees. Limit: ${limit}, offset: ${offset}`;
    }

    // @Get(':id')
    // findOne(@Param params) {
    //     return `This action returns #${params.id} coffee`;
    // }
    @Get(':id')
    findOne(@Param('id') id: string) {
        return `This action returns #${id} coffee`;
    }

    @Post()
    create(@Body('name') name: string) {
        return name;
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() body: object) {
        return `This action updates #${id} coffee`;
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return `This action removes #${id} coffee`;
    }

}
