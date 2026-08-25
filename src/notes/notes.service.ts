import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Notes } from "./entity/entity.notes";
import { Repository, Like } from "typeorm"; 
import { NotesDto } from "./dto/create.notes";

@Injectable()
export class NNotesService {
    constructor(
        @InjectRepository(Notes)
        private readonly notesRepository: Repository<Notes>
    ) { }

    async create(createNoteDto: NotesDto, userId: string) {
        const notes = this.notesRepository.create({
            ...createNoteDto,
            users: { id: userId as any },
        });
        return await this.notesRepository.save(notes);
    }

    async findByKeyWord(userId: string, keyword: string) {
                return await this.notesRepository.find({
            where: [
                {
                    users: { id: userId as any },
                    title: Like(`%${keyword}%`)
                },
                {
                    users: { id: userId as any },
                    body: Like(`%${keyword}%`)
                }
            ],
            relations: { users: true },
        });
    }



    async findUserNotes(userId: string) {
        const notes = await this.notesRepository.find({
            where: { users: { id: userId as any } }
        });
        return notes;
    }

    async filterNotesByTag(userId: string, tag: string) {
        const notes = await this.notesRepository.find({
            where: { users: { id: userId as any }, tag: Like(`%${tag}%`) }
        });
        return notes;
    }       

}