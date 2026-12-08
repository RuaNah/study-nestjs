import { Injectable } from '@nestjs/common';
import { get } from 'http';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
    private users: { id: number; name: string }[] = [
        { id: 1, name: 'User1' },
        { id: 2, name: 'User2' },
        { id: 3, name: 'User3' }
    ];
    getUsers(): { id: number; name: string }[] {
        return this.users;
    }
    getUserById(id: number): { id: number; name: string } | undefined {
        return this.users.find(user => user.id === id);
    }
    createUser(createUserDto: CreateUserDto)  {
        const newUser = { id: this.users.length + 1, ...createUserDto };
        this.users.push(newUser);
        return newUser;
    }
}
