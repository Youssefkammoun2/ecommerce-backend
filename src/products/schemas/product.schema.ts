import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Product {
  @Prop({ required: true }) name: string;
  @Prop() description: string;
  @Prop({ required: true }) price: number;
  @Prop({ default: 0 }) stock: number;
  @Prop() category: string;
}
export const ProductSchema = SchemaFactory.createForClass(Product);
