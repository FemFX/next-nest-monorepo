import { TriangleExclamation } from '@gravity-ui/icons';
import { Icon, Text, Tooltip } from '@gravity-ui/uikit';
import { declineWord } from '@manage-easy/decline-word';
import dayjs from 'dayjs';

import { BaseColumn } from '../../base-column';
import './deadline.scss';
import { Show } from '@manage-easy/ui';
import { formatDateDefault } from '@manage-easy/utils';

function getDeadlineColor(difference: number, limit: number) {
	if (difference < limit) {
		return 'danger';
	}
	if (difference < limit * 2) {
		return 'warning-heavy';
	}

	return 'normal';
}

export function DeadlineColumn({
	limit,
	deadline,
	isCompleted,
}: {
	limit: number;
	deadline?: Date | string | null | number;
	isCompleted?: boolean;
}) {
	return (
		<BaseColumn
			value={deadline ? dayjs(deadline).startOf('day') : null}
			renderValue={(deadline) => {
				const now = dayjs().startOf('day');
				const difference = deadline.diff(now, 'day');
				const type = getDeadlineColor(difference, limit);

				if (isCompleted) {
					return (
						<Tooltip content={deadline.format('DD.MM.YYYY hh:mm:ss')}>
							<Text className="g-data-table__deadline-cell" variant="body-1">
								{deadline.format('DD.MM.YYYY')}
							</Text>
						</Tooltip>
					);
				}

				return (
					<Tooltip content={deadline.format('DD.MM.YYYY hh:mm:ss')}>
						<Text
							className="g-data-table__deadline-cell"
							color={type === 'normal' ? undefined : type}
							variant="body-1"
						>
							{type !== 'normal' && (
								<div>
									<Icon data={TriangleExclamation} />
								</div>
							)}
							&nbsp;
							<Show when={difference === 0}>Сегодня</Show>
							<Show when={difference < 0}>
								Просрочено на {Math.abs(difference)}&nbsp;
								{declineWord(Math.abs(difference), {
									base: 'д',
									one: 'ень',
									two: 'ня',
									five: 'ней',
								})}
							</Show>
							<Show when={difference === 1}>Завтра</Show>
							<Show when={1 < difference && difference < 15}>
								Через {Math.abs(difference)}&nbsp;
								{declineWord(Math.abs(difference), {
									base: 'д',
									one: 'ень',
									two: 'ня',
									five: 'ней',
								})}
							</Show>
							<Show when={15 <= difference}>
								{formatDateDefault(deadline.toDate())}
							</Show>
						</Text>
					</Tooltip>
				);
			}}
		/>
	);
}
