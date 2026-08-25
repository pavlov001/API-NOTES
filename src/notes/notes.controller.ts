import { Body, Controller, Get, Post, Query, Req, UseGuards } from "@nestjs/common";
import { NNotesService } from "./notes.service";
import { NotesDto } from "./dto/create.notes";
import { JwtGuard } from "../auth/jwt-guard.guard";

@Controller('api/notes')
@UseGuards(JwtGuard)
export class NoteController {
    constructor(private readonly notesService: NNotesService) { }

    @Post('create')
    create(@Body() createNotesDto: NotesDto, @Req() req) {
        const userId = req.user.sub;
        return this.notesService.create(createNotesDto, userId);
    }

    @Get('search')
    search(@Req() req, @Query('keyword') keyword: string) {
        const userId = req.user.sub;
        return this.notesService.findByKeyWord(userId, keyword);
    }

    @Get('user-notes')
    getUserNotes(@Req() req) {
        const userId = req.user.sub;
        console.log()
        return this.notesService.findUserNotes(userId);
    }

    @Get('filter-by-tag')
    filterByTag(@Req() req, @Query('tag') tag: string) {
        const userId = req.user.sub;
        return this.notesService.filterNotesByTag(userId, tag);
    }
}