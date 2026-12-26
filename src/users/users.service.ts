import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private model: Model<User>) {}

  async create(dto: CreateUserDto) {
    try {
      return await this.model.create(dto);
    } catch (error) {
      if ((error as { code?: number }).code === 11000) {
        throw new ConflictException('Email déjà utilisé');
      }
      throw error;
    }
  }

  async findOne(id: string) {
    const user = await this.model.findById(id);
    if (!user) throw new NotFoundException('Utilisateur introuvable');
    return user;
  }
}
