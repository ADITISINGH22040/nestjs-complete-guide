import { Controller, Post, Body, Get, Param, Delete, Patch, UseInterceptors, Session, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dtos';
import { UpdateUserDto } from './dtos/update-users-dtos';
import { UsersService } from './users.service';
import { UserDto } from './dtos/user-dto';
import {AuthService} from './auth.service';
import { Serialize } from '../interceptors/serialize_interceptors';


@Controller('auth')
export class UsersController {
    constructor(private usersService: UsersService,
        private authService: AuthService
    ) {}

    @Get('/whoami')
    async whoAmI(@Session() session: any) {
        if (!session.userId) {
            throw new UnauthorizedException('Not signed in');
        }

        const user = await this.usersService.findOne(session.userId);
        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        return user;
    }

    @Post('/signout')
    signOut(@Session() session: any) {
        session.userId = null;
    }

    @Post('signup')
    async createUser(@Body() body: CreateUserDto, @Session() session: any) {
        const user = await this.authService.signup(body.email, body.password);
        session.userId = user.id;
        return user;
    }

    @Post('signin')
    async signin(@Body() body: CreateUserDto, @Session() session: any) {
        const user=await this.authService.signin(body.email, body.password);
        session.userId = user.id;
        return user;
    }
    @Serialize(UserDto)
    @Get(':id')
    async findUser(@Param('id') id: string) {
        return await this.usersService.findOne(parseInt(id));
    }

    @Delete('/:id')
    removeUser(@Param('id') id:string){
        return this.usersService.remove(parseInt(id));
    }

    @Patch(':id')
    UpdateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
        return this.usersService.update(parseInt(id), body);
    }

}
