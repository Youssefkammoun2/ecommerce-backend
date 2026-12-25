import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private model: Model<Product>) {}

  create(dto: CreateProductDto) {
    return this.model.create(dto);
  }

  findAll() {
    return this.model.find();
  }

  async findOne(id: string) {
    const product = await this.model.findById(id);
    if (!product) throw new NotFoundException('Produit introuvable');
    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.model.findByIdAndUpdate(id, dto, { returnDocument: 'after' });
    if (!product) throw new NotFoundException('Produit introuvable');
    return product;
  }

  async remove(id: string) {
    const product = await this.model.findByIdAndDelete(id);
    if (!product) throw new NotFoundException('Produit introuvable');
    return product;
  }
}
