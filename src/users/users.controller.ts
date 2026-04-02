import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiUnauthorizedResponse,
  ApiConflictResponse,
  ApiBearerAuth,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { AuthGuard } from '../auth/auth.guard';
import { MessageResponseDto, ErrorResponseDto } from '../common/dto/response.dto';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ⚠️ BUG PROPOSITAL #1: Retorna 200 em vez de 201 na criação
  @Post()
  @HttpCode(200)
  @ApiOperation({
    summary: 'Criar novo usuário',
    description: 'Cria um usuário com name, email e password. Rota pública (sem autenticação).',
  })
  @ApiBody({ type: CreateUserDto })
  @ApiOkResponse({ description: 'Usuário criado (⚠️ status 200 — deveria ser 201)', type: UserResponseDto })
  @ApiBadRequestResponse({ description: 'Dados inválidos', type: ErrorResponseDto })
  @ApiConflictResponse({ description: 'Email já cadastrado', type: ErrorResponseDto })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @UseGuards(AuthGuard)
  @ApiBearerAuth('bearer')
  @ApiOperation({ summary: 'Listar todos os usuários' })
  @ApiOkResponse({ description: 'Lista de usuários', type: [UserResponseDto] })
  @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado', type: ErrorResponseDto })
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('bearer')
  @ApiOperation({ summary: 'Buscar usuário por ID' })
  @ApiParam({ name: 'id', type: Number, example: 1, description: 'ID do usuário' })
  @ApiOkResponse({ description: 'Usuário encontrado', type: UserResponseDto })
  @ApiNotFoundResponse({ description: 'Usuário não encontrado', type: ErrorResponseDto })
  @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado', type: ErrorResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findById(id);
  }

  // ⚠️ BUG PROPOSITAL #2: PUT aceita body vazio sem erro
  @Put(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('bearer')
  @ApiOperation({
    summary: 'Atualizar usuário',
    description: 'Atualiza os dados de um usuário existente. Todos os campos são opcionais.',
  })
  @ApiParam({ name: 'id', type: Number, example: 1, description: 'ID do usuário' })
  @ApiBody({ type: UpdateUserDto })
  @ApiOkResponse({ description: 'Usuário atualizado', type: UserResponseDto })
  @ApiNotFoundResponse({ description: 'Usuário não encontrado', type: ErrorResponseDto })
  @ApiConflictResponse({ description: 'Email já em uso por outro usuário', type: ErrorResponseDto })
  @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado', type: ErrorResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.update(id, updateUserDto);
  }

  // ⚠️ BUG PROPOSITAL #3: Mensagem de sucesso genérica no delete
  @Delete(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('bearer')
  @HttpCode(200)
  @ApiOperation({ summary: 'Remover usuário' })
  @ApiParam({ name: 'id', type: Number, example: 1, description: 'ID do usuário' })
  @ApiOkResponse({ description: 'Usuário removido (⚠️ resposta genérica)', type: MessageResponseDto })
  @ApiNotFoundResponse({ description: 'Usuário não encontrado', type: ErrorResponseDto })
  @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado', type: ErrorResponseDto })
  remove(@Param('id', ParseIntPipe) id: number) {
    this.usersService.delete(id);
    return { message: 'Operação realizada' };
  }

  // ⚠️ BUG PROPOSITAL #4: Delay artificial de 3s na resposta
  @Get(':id/slow')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('bearer')
  @ApiOperation({
    summary: 'Buscar usuário por ID (lento)',
    description: '⚠️ Endpoint com delay artificial de 3 segundos. Use para testar timeouts e performance.',
  })
  @ApiParam({ name: 'id', type: Number, example: 1, description: 'ID do usuário' })
  @ApiOkResponse({ description: 'Usuário encontrado (após ~3s de delay)', type: UserResponseDto })
  @ApiNotFoundResponse({ description: 'Usuário não encontrado', type: ErrorResponseDto })
  @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado', type: ErrorResponseDto })
  async findOneSlow(@Param('id', ParseIntPipe) id: number) {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    return this.usersService.findById(id);
  }
}
