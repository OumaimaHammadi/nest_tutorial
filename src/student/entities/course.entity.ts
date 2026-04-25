import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Student } from "./student.entity";


@Entity()

export class Course{
    @PrimaryGeneratedColumn()
    id:number;
    
    @Column()
    name:string;

    // @JoinTable()
    @ManyToMany(type => Student,
         student => student.courses)
    student : Student[]
}
