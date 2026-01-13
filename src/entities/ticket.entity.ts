import {Entity,Column, PrimaryGeneratedColumn, CreateDateColumn,} from 'typeorm';

@Entity()
export class Ticket{

@PrimaryGeneratedColumn('uuid')
id! : string

@Column()
title! : string

@Column()
description!:string

@Column({
        type: 'enum',
        enum: ['user', 'agent','admin'],
        default: 'user'
})
role!: string;

@Column({
    type:'enum',
    enum:['open','in_progress','closed']
})
status!:string

@Column()
isActive!:boolean

@CreateDateColumn()
createdAt!: Date;


}