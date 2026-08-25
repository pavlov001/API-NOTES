import { IsNotEmpty, IsString } from "class-validator";

export class NotesDto{
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    @IsString()
    body: string;

    @IsNotEmpty()
    @IsString({ each: true })
    tag: string[];
}