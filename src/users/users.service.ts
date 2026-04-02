import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { User } from './user.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      name: 'João Silva',
      email: 'joao@email.com',
      password: 'senha123',
      createdAt: new Date('2025-01-15T10:30:00').toISOString(),
    },
    {
      id: 2,
      name: 'Maria Souza',
      email: 'maria@email.com',
      password: 'senha456',
      createdAt: new Date('2025-02-20T14:00:00').toISOString(),
    },
    {
      id: 3,
      name: 'Carlos Oliveira',
      email: 'carlos@email.com',
      password: 'senha789',
      createdAt: new Date('2025-03-10T09:15:00').toISOString(),
    },
  ];

  private nextId = 4;

  findAll(): Omit<User, 'password'>[] {
    return this.users.map(({ password, ...user }) => user);
  }

  findById(id: number): Omit<User, 'password'> {
    const user = this.users.find((u) => u.id === id);

    if (!user) {
      throw new NotFoundException(`Usuário com id ${id} não encontrado`);
    }

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email);
  }

  create(dto: CreateUserDto): Omit<User, 'password'> {
    const existingUser = this.findByEmail(dto.email);

    if (existingUser) {
      throw new ConflictException(`Já existe um usuário com o email ${dto.email}`);
    }

    const newUser: User = {
      id: this.nextId++,
      name: dto.name,
      email: dto.email,
      password: dto.password,
      createdAt: new Date().toISOString(),
    };

    this.users.push(newUser);

    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  update(id: number, dto: UpdateUserDto): Omit<User, 'password'> {
    const index = this.users.findIndex((u) => u.id === id);

    if (index === -1) {
      throw new NotFoundException(`Usuário com id ${id} não encontrado`);
    }

    if (dto.email) {
      const existingUser = this.users.find(
        (u) => u.email === dto.email && u.id !== id,
      );
      if (existingUser) {
        throw new ConflictException(`Já existe um usuário com o email ${dto.email}`);
      }
    }

    this.users[index] = { ...this.users[index], ...dto };

    const { password, ...userWithoutPassword } = this.users[index];
    return userWithoutPassword;
  }

  delete(id: number): void {
    const index = this.users.findIndex((u) => u.id === id);

    if (index === -1) {
      throw new NotFoundException(`Usuário com id ${id} não encontrado`);
    }

    this.users.splice(index, 1);
  }
}
