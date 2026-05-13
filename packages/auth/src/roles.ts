import { z } from 'zod';

export enum RoleEnum {
	/// Владелец
	Owner = 'Owner',
	/// Администратор
	Admin = 'Admin',

	/// Директор | Технический Директор
	Director = 'Director',

	/// Менеджер | РОП
	Manager = 'Manager',

	/// Прораб
	Foreman = 'Foreman',

	/// Инженер | ГИП
	Engineer = 'Engineer',

	/// Сметчик
	Estimator = 'Estimator',

	/// Архитектор | Проектировщик | Конструктор
	Architect = 'Architect',

	/// Бухгалтер | Финансист
	Accountant = 'Accountant',

	/// Снабженец | ПТО менеджер
	Supplier = 'Supplier',
}

export const roleSchema = z.nativeEnum(RoleEnum);

export type Role = z.infer<typeof roleSchema>;
