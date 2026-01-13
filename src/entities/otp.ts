import {Entity,Column, PrimaryGeneratedColumn, CreateDateColumn,} from 'typeorm';

@Entity()
export class Message{

@PrimaryGeneratedColumn('uuid')
id! : string

@Column()
email! : string

@Column()
code! : string


@Column({
        type: 'enum',
        enum: ['verify_email', 'reset_password'],
        default: 'verify_email'
})
type!: string;


@CreateDateColumn()
createdAt!: Date;

}