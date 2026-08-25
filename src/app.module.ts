import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { NoteModule } from "./notes/notes.module";
import { UsersModule } from "./users/users.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Users } from "./users/entity/entity.user";
import { Notes } from "./notes/entity/entity.notes";




@Module({
  imports: [TypeOrmModule.forRoot({
     type:'mysql',
    host:'localhost',
    port:3306,
    username:'root',
    password:'Pavlov12@',
    database:'my_db',
    entities:[Users, Notes],
    synchronize:true,
    autoLoadEntities:true}),
    UsersModule,
     NoteModule,
     AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
