import { Prisma, PrismaClient, TaskableEntity } from '@prisma/client';
import { connect } from 'src/libs/prisma';
import {
	mapTaskOnEntity,
	taskOnEntityInclude,
} from 'src/modules/v1/tasks/task-entities/models';
import { taskableToEntityIdKeyMapper } from '../mappers';

const xPrisma = new PrismaClient();

export const taskOnEntitiesExtension = Prisma.defineExtension({
	name: 'task-on-entities',
	model: {
		taskOnEntity: {
			/**
			 * Изменение порядка задач для указанной сущности
			 */
			reorder: async (
				// Тип сущности и её идентификатор
				entity: { type: TaskableEntity; id: number },
				// Массив объектов с идентификаторами задач и их новыми порядками
				data: { taskId: number; order: number }[],
			) => {
				await xPrisma.$transaction(
					data.map(({ taskId, order }) =>
						xPrisma.taskOnEntity.update({
							where: {
								taskId_contactId:
									entity.type === TaskableEntity.Contact
										? { contactId: entity.id, taskId }
										: undefined,
								taskId_projectId:
									entity.type === TaskableEntity.Project
										? { projectId: entity.id, taskId }
										: undefined,
								taskId_architecturalProjectId:
									entity.type === TaskableEntity.ArchitecturalProject
										? { architecturalProjectId: entity.id, taskId }
										: undefined,
							},
							data: { order },
						}),
					),
				);
			},
			/**
			 * Привязка задачи к сущности
			 */
			assign: async ({
				entity,
				entityId,
				taskId,
			}: {
				// Тип сущности
				entity: TaskableEntity;
				// Идентификатор сущности
				entityId: number;
				// Идентификатор задачи
				taskId: number;
			}) => {
				const entityKey = taskableToEntityIdKeyMapper[entity].replace('Id', '');
				return xPrisma.taskOnEntity
					.create({
						data: {
							task: connect(taskId),
							entity,
							[entityKey]: connect(entityId),
						},
						include: taskOnEntityInclude,
					})
					.then(mapTaskOnEntity);
			},
			/**
			 * Удаление привязки задачи от сущности
			 */
			unassign: async ({
				entity,
				entityId,
				taskId,
			}: {
				// Тип сущности
				entity: TaskableEntity;
				// Идентификатор сущности
				entityId: number;
				// Идентификатор задачи
				taskId: number;
			}) => {
				return xPrisma.taskOnEntity.delete({
					where: {
						taskId_contactId:
							entity === TaskableEntity.Contact
								? { contactId: entityId, taskId }
								: undefined,
						taskId_projectId:
							entity === TaskableEntity.Project
								? { projectId: entityId, taskId }
								: undefined,
						taskId_architecturalProjectId:
							entity === TaskableEntity.ArchitecturalProject
								? { architecturalProjectId: entityId, taskId }
								: undefined,
					},
				});
			},
			/**
			 * Массовая привязка задач к сущности
			 */
			assignMany: async ({
				entity,
				entityId,
				taskIds,
			}: {
				// Тип сущности
				entity: TaskableEntity;
				// Идентификатор сущности
				entityId: number;
				// Массив идентификаторов задач
				taskIds: number[];
			}) => {
				const entityKey = taskableToEntityIdKeyMapper[entity].replace('Id', '');

				return xPrisma
					.$transaction(
						taskIds.map((taskId) =>
							xPrisma.taskOnEntity.create({
								data: {
									entity,
									task: connect(taskId),
									[entityKey]: connect(entityId),
								},
								include: taskOnEntityInclude,
							}),
						),
					)
					.then((tasks) => tasks.map(mapTaskOnEntity));
			},
		},
	},
});
