import type { PropsWithChildren } from 'react';

import { Detail } from '@gravity-ui/illustrations';

import { WithEmptyScreen } from '@/components/ui/empty-screen';

import { LinkButton } from '@/components/ui/link-button';
import { Plus } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';

export function ProjectDocumentationCollectionWrapper({
	children,
	projectId,
	isEmpty,
}: PropsWithChildren<{ projectId: number; isEmpty: boolean }>) {
	return (
		<WithEmptyScreen
			action={
				<LinkButton
					size="l"
					view="action"
					href={`/projects/construction/${projectId}/settings/documentation`}
				>
					<Icon data={Plus} />
					Добавить документацию
				</LinkButton>
			}
			description="Добавьте документацию в настройках проекта, чтобы начать работу"
			cover={<Detail height={250} />}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
		>
			{children}
		</WithEmptyScreen>
	);
}
