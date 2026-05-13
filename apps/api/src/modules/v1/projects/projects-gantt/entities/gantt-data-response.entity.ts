import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { t } from 'src/libs/typebox';
import { GanttLinkEntity } from './gantt-link.entity';
import { GanttTaskEntity } from './gantt-task.entity';

export const GanttDataResponse = Type.Object({
	deadline: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Крайний срок (дедлайн)',
		}),
	),
	realDeadline: Nullable(
		t.Date({
			format: 'date-time',
			description: 'Крайний срок по договору',
		}),
	),
	links: Type.Array(GanttLinkEntity, {
		description: 'Список связей в диаграмме Ганта',
	}),
	tasks: Type.Array(GanttTaskEntity, {
		description: 'Список задач в диаграмме Ганта',
	}),
});
