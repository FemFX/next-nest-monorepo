import {
	type ArgumentsHost,
	ExceptionFilter,
	HttpStatus,
	Logger,
} from '@nestjs/common';
import { Catch } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Prisma } from '@prisma/client';
import type { Response } from 'express';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaClientExceptionFilter implements ExceptionFilter {
	private readonly logger = new Logger(PrismaClientExceptionFilter.name);

	constructor(public reflector: Reflector) {}

	catch(
		exception: Prisma.PrismaClientKnownRequestError & { code?: string },
		host: ArgumentsHost,
	) {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse<Response>();

		let status: HttpStatus;
		let message: string;

		switch (exception.code) {
			case 'P1008': {
				message =
					'Операция прервана из-за тайм-аута. Попробуйте повторить запрос позже.';
				status = HttpStatus.REQUEST_TIMEOUT;
				break;
			}

			case 'P2000': {
				const field = exception.meta?.field_name || 'неизвестное поле';
				message = `Значение в поле '${field}' слишком большое для типа данных. Проверьте корректность вводимых данных.`;
				status = HttpStatus.BAD_REQUEST;
				break;
			}

			case 'P2001': {
				const model = exception.meta?.model_name || 'неизвестная модель';
				message = `Запись для модели '${model}' с указанными параметрами не найдена.`;
				status = HttpStatus.NOT_FOUND;
				break;
			}

			case 'P2002':
				{
					const target = exception.meta?.target;
					const targetIsArray = Array.isArray(target);
					const fields = targetIsArray
						? target.join(', ')
						: target || 'неизвестное поле';
					message = `Нарушение уникального ограничения на пол${Array.isArray(target) && target.length > 1 ? 'ях:' : 'е'} ${fields}. Запись с такими значениями уже существует.`;
					status = HttpStatus.CONFLICT;
				}
				break;

			case 'P2003':
				{
					const field = exception.meta?.field_name || 'неизвестное поле';
					message = `Нарушение внешнего ключа на поле: ${field}. Проверьте существование связанной записи.`;
					status = HttpStatus.UNPROCESSABLE_ENTITY;
				}
				break;

			case 'P2004':
				{
					message = `Нарушение ограничения базы данных. ${exception.meta?.database_error}`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2005':
				{
					const invalidField = exception.meta?.field_name || 'неизвестное поле';
					message = `Недопустимое значение в поле: ${invalidField}. Проверьте соответствие данных ожидаемому типу.`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2006':
				{
					const invalidValueField =
						exception.meta?.field_name || 'неизвестное поле';
					message = `Предоставлено недопустимое значение для поля: ${invalidValueField}. Проверьте вводимые данные.`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2007':
				{
					message = `Ошибка валидации данных. ${exception.meta?.database_error}`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2011':
				{
					const nullConstraintField =
						exception.meta?.constraint || 'неизвестное поле';
					message = `Нарушение ограничения NOT NULL на поле: ${nullConstraintField}. Поле не может быть пустым.`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2012':
				{
					const missingArgument =
						exception.meta?.argument_name || 'неизвестный аргумент';
					const missingField = exception.meta?.field_name || 'неизвестное поле';
					message = `Отсутствует обязательный аргумент: ${missingArgument} для поля: ${missingField}.`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2014':
				{
					const relationName =
						exception.meta?.relation_name || 'неизвестная связь';
					const modelA = exception.meta?.model_a_name || 'неизвестная модель';
					const modelB = exception.meta?.model_b_name || 'неизвестная модель';
					message = `Изменение нарушает обязательную связь '${relationName}' между моделями ${modelA} и ${modelB}.`;
					status = HttpStatus.UNPROCESSABLE_ENTITY;
				}
				break;

			case 'P2015':
				{
					message = `Связанная запись не найдена. ${exception.meta?.details}`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2016': {
				message =
					'Ошибка доступа к строке. Строка не существует или была удалена.';
				status = HttpStatus.NOT_FOUND;
				break;
			}

			case 'P2017':
				{
					const relation = exception.meta?.relation_name || 'неизвестная связь';
					const parent =
						exception.meta?.parent_name || 'неизвестная родительская запись';
					const child =
						exception.meta?.child_name || 'неизвестная дочерняя запись';
					message = `Записи для связи ${relation} между ${parent} и ${child} не связаны.`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2018':
				{
					message = `Не найдены необходимые связанные записи. ${exception.meta?.details}`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2019':
				{
					message = `Ошибка ввода данных. ${exception.meta?.details}`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2020':
				{
					message = `Значение выходит за пределы допустимого диапазона. ${exception.meta?.details}`;
					status = HttpStatus.UNPROCESSABLE_ENTITY;
				}
				break;

			case 'P2023':
				{
					message = `Несогласованность данных в столбце. ${exception.meta?.message}`;
					status = HttpStatus.BAD_REQUEST;
				}
				break;

			case 'P2025':
				{
					message = `Операция не выполнена, так как зависимые записи не найдены. ${exception.meta?.cause}`;
					status = HttpStatus.NOT_FOUND;
				}
				break;

			default:
				{
					this.logger.error('Необработанная ошибка Prisma', exception);
					const shortMessage = exception.message.substring(
						exception.message.indexOf('→'),
					);
					message = `[${exception.code}]: ${shortMessage
						.substring(shortMessage.indexOf('\n'))
						.replace(/\n/g, '')
						.trim()}`;
					status = HttpStatus.INTERNAL_SERVER_ERROR;
				}
				break;
		}

		response.status(status).json({
			statusCode: status,
			message: message,
		});
	}
}
