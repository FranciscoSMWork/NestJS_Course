import { Controller, Get, Param } from '@nestjs/common';

@Controller('coffees')
export class CoffeesController {

    @Get('flavors')
    findAll() {
        return 'This action returns all the coffees';
    }


    // @Get(':id')
    // findOne(@Param params) {
    //     return `This action returns #${params.id} coffee`;
    // }
    @Get(':id')
    findOne(@Param('id') id: string) {
        return `This action returns #${id} coffee`;
    }
}
