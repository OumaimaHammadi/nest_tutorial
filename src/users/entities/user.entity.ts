import { IsNotEmpty, IsString } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity()
export class User{
    @PrimaryGeneratedColumn()

     id:number;


     @Column({nullable:true})

     userUUID:string;


      @Column()

     userName:string;


      @Column()

     email:string;


      @Column()

     password:string;


     @Column({nullable:true})
     role:string;
}