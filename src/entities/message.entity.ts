import {Entity,Column, PrimaryGeneratedColumn, CreateDateColumn,} from 'typeorm';

@Entity()
export class Message{

@PrimaryGeneratedColumn('uuid')
id! : string

@Column()
content! : string

@Column({
        type: 'enum',
        enum: ['user', 'agent'],
        default: 'user'
})
senderRole!: string;


@Column()
isInternal!:boolean

@CreateDateColumn()
createdAt!: Date;

}