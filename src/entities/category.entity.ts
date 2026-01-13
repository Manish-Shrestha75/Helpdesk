import {Entity,Column, PrimaryGeneratedColumn, CreateDateColumn,} from 'typeorm';

@Entity()
export class Category{

@PrimaryGeneratedColumn('uuid')
id! : string

@Column('unique')
name! : string

@Column()
description! : string

@CreateDateColumn()
createdAt!: Date;

}