import { Injectable, NotFoundException } from '@nestjs/common';


interface User {
    id: number;
    name: string;
    email: string;
    password: string;
}
interface Meta {
    total : number;
    page : number;
    limit : number;
    pageCount : number;
    totalPages : number;
    hasPreviousPage : boolean;
    hasNextPage : boolean;
}

@Injectable()
export class UsersService {
    private readonly users: User[] = [
        {
            id: 1,
            name: 'John Doe',
            email: 'john.doe@example.com',
            password: '123456',
        },
        {
            id: 2,
            name: 'Jane Smith',
            email: 'jane.smith@example.com',       
            password: '123456',
        },
    ];

    findAll(): any{
        return {
            data : this.users,
            message : 'Users fetched successfully',
            meta : {
                total : this.users.length,
                page : 1,
                limit : 10,
                pageCount : 1,
                totalPages : 1,
                hasPreviousPage : false,
                hasNextPage : false,
            },
        }
    }

    findOne(id: number): any {
        const user = this.users.find((user) => user.id === id);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }
}
