import { AsideMenu } from '@/components/aside-menu';
import { routes } from '@/lib/routes';

const links = (projectId: number) => [
	{
		href: routes.constructionProjectSettings(projectId),
		label: 'Проект',
	},
	{
		href: routes.constructionProjectSettingsMembers(projectId),
		label: 'Участники',
	},
	{
		href: routes.constructionProjectSettingsContacts(projectId),
		label: 'Контакты',
	},
	{
		href: routes.constructionProjectSettingsDocumentation(projectId),
		label: 'Проектная документация',
	},
];

export function Menu({ projectId }: { projectId: number }) {
	return <AsideMenu links={links(projectId)} />;
}
