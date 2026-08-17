import {Injectable} from '@nestjs/common';
import { UsersService } from './users.service';
import { BadRequestException } from '@nestjs/common';
import {randomBytes,scrypt as _scrypt} from 'crypto';
import { promisify } from 'util';
import { Buffer } from 'buffer';
import { NotFoundException } from '@nestjs/common';
const scrypt = promisify(_scrypt);
@Injectable()
export class AuthService {
    constructor(private usersService: UsersService){}
    async signup(email:string,password:string){
        const user= await this.usersService.find(email);
        if(user.length){
            throw new BadRequestException('email in use');
        }
        const salt=randomBytes(8).toString('hex');
        const hash= await scrypt(password,salt,32) as Buffer;
        const result= salt+'.'+hash.toString('hex');
        const User= await this.usersService.create(email,result);
        return User;
    }


    async signin(email: string, password: string){
        const [user]= await this.usersService.find(email);
        if(!user){
            throw new NotFoundException('user not found');
        }
       const [salt,storedHash]=user.password.split('.');
       const hash= await scrypt(password,salt,32) as Buffer;
       if(storedHash!=hash.toString('hex')){
           throw new BadRequestException('bad password');
       }
            return user;
       }
    }