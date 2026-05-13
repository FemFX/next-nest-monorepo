import type { PropsWithChildren } from 'react';

import { Plus } from '@gravity-ui/icons';
import { Project } from '@gravity-ui/illustrations';
import { Icon } from '@gravity-ui/uikit';

import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { LinkButton } from '@/components/ui/link-button';
import Can from '@/lib/casl/components/can';
import { routes } from '@/lib/routes';

export function ResourceCollectionWrapper({
	children,
	isEmpty,
	illustrationHeight = 250,
	illustrationWidth,
	className,
	borderNone,
	projectId,
	description,
}: PropsWithChildren<{
	isEmpty: boolean;
	illustrationHeight?: number;
	illustrationWidth?: number;
	className?: string;
	borderNone?: boolean;
	description?: string;
	projectId: number;
}>) {
	return (
		<WithEmptyScreen
			action={
				<Can I="create" a="ProjectResource">
					<LinkButton
						href={routes.constructionProjectEstimate(projectId)}
						size="l"
						view="action"
					>
						<Icon data={Plus} />
						Добавить ресурс
					</LinkButton>
				</Can>
			}
			cover={<Project height={illustrationHeight} width={illustrationWidth} />}
			description={description}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
			className={className}
			borderNone={borderNone}
		>
			{children}
		</WithEmptyScreen>
	);
}
