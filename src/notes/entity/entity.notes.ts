import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "../../users/entity/entity.user";

@Entity('notes')
export class Notes{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    title: string;

    @Column()
    body: string;

    @Column({type: 'simple-array', nullable: true})
    tag:string[];

    @ManyToOne(() => Users, user => user.notes,  { onDelete: 'CASCADE' } )
    @JoinColumn({ name: 'userId' })
    users: Users;

}