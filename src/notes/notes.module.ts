import { Module } from "@nestjs/common";
import { NoteController } from "./notes.controller";
import { NNotesService } from "./notes.service";
import { Notes } from "./entity/entity.notes";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersModule } from "../users/users.module";
import { AuthModule } from "../auth/auth.module";

@Module({
    imports: [UsersModule,
        TypeOrmModule.forFeature([Notes]),
    AuthModule],
    controllers: [NoteController],
    providers: [NNotesService]
})
export class NoteModule{}