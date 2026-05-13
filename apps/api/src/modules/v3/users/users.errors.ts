import { BadRequestException, ForbiddenException } from '@nestjs/common';

export class CannotChangePasswordException extends ForbiddenException {
	constructor() {
		super('Вы не можете изменить пароль этому пользователю');
	}
}

export class InvalidCurrentPasswordException extends BadRequestException {
	constructor() {
		super('Введен неверный текущий пароль');
	}
}

export class MissingCurrentPasswordException extends BadRequestException {
	constructor() {
		super('Введите текущий пароль');
	}
}
