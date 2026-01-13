import {Entity,Column, PrimaryGeneratedColumn, CreateDateColumn,} from 'typeorm';

@Entity()
export class User{

@PrimaryGeneratedColumn('uuid')
id! : string

@Column()
email! : string

@Column()
name!:string

@Column({
        type: 'enum',
        enum: ['user', 'agent','admin'],
        default: 'user'
})
role!: string;

@Column()
password!:string

@Column()
confirmPassword!:string

@Column()
isVerified!: boolean

@Column()
isActive!:boolean

@CreateDateColumn()
createdAt!: Date;


}