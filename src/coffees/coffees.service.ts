import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffee.entity';
import { UpdateCoffeeDto } from './dto/update-coffee.dto/update-coffee.dto';

@Injectable()
export class CoffeesService {
    private coffees: Coffee[] = [
        {
            id: 1,
            name: 'Shipwreck Roast',
            brand: 'Buddy Brew',
            flavors: ['chocolate', 'vanilla']
        },
    ];

    findAll() {
        return this.coffees;
    }

    findOne(id: string) {
        //throw 'Random Error'; Gera erro 500
        const coffee = this.coffees.find(item => item.id === +id);
        if(!coffee) {
            //throw new HttpException(`Coffee #${id} not found`, HttpStatus.NOT_FOUND);
            throw new NotFoundException(`Coffee #${id} not found`); //Gera erro 404
        }
        return coffee;
    }

    create(createCoffeeDto: any) {
        this.coffees.push(createCoffeeDto);
    }

    update(id: string, updateCoffeeDto: UpdateCoffeeDto) {
        const existingCoffee = this.findOne(id);
        if (existingCoffee) {
            throw new NotFoundException(`Coffee #${id} not found`);
        }
        //update the existing entity
    }

    remove(id: string) {
        const coffeeIndex = this.coffees.findIndex(item => item.id === +id);
        if (coffeeIndex < 0) {
            throw new NotFoundException(`Coffee #${id} not found`);
        }
        this.coffees.splice(coffeeIndex, 1);
    }
}
