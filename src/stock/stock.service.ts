import { Injectable } from '@nestjs/common';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { InjectEntityManager, InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { Stock } from './entities/stock.entity';

@Injectable()
export class StockService {
  // @InjectEntityManager()
  // private manager: EntityManager

  constructor(
    // @InjectEntityManager() private manager: EntityManager
    @InjectRepository(Stock) private stockRepository: Repository<Stock>,
  ) { }

  create(createStockDto: CreateStockDto) {
    // return this.manager.save(Stock, createStockDto)
    return this.stockRepository.save(createStockDto)
  }

  findAll() {
    // return this.manager.find(Stock)
    return this.stockRepository.find()
  }

  findOne(id: number) {
    // return this.manager.findOne(Stock, {
    //   where: {
    //     id: id
    //   }
    // })
    return this.stockRepository.findOne({
      where: {
        id: id
      }
    })
    

  }

  update(id: number, updateStockDto: UpdateStockDto) {
    // return this.manager.update(Stock, { id: id }, updateStockDto)
    return this.stockRepository.update({ id: id }, updateStockDto)
  }

  remove(id: number) {
    // return this.manager.delete(Stock, {
    //   id: id
    // })
    return this.stockRepository.delete({
      id: id
    })
    

  }
}
