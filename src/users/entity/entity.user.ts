import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Notes } from "../../notes/entity/entity.notes";
import { Exclude } from "class-transformer";

@Entity('users')
export class Users {

    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column()
    username: string

    @Column()
    email: string

    @Column()
    @Exclude()
    password: string

    @OneToMany(() => Notes, note => note.users)
    notes: Notes[]
}