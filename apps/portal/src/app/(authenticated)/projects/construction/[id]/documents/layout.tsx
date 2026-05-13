import { ReactNode } from 'react';

import { CreateProjectAgreementButton } from '@/app-configuration/create-buttons/create-project-additional-agreement-button';
import { AgreementsMenuInner } from '@/app/(authenticated)/projects/construction/[id]/documents/_components/agreements-menu';
import { AsideMenu } from '@/components/aside-menu';
import { routes } from '@/lib/routes';
import { ProjectNavBar } from '../_components/project-nav-bar';
import { MenuSelect } from './_components/menu-select';

type Params = Promise<{ id: number }>;

export default async function ProjectDocumentsLayout({
	children,
	params,
}: { children: ReactNode; params: Params }) {
	const { id } = await params;

	const projectId = Number(id);
	const pathname = routes.constructionProjectDocuments(id);

	return (
		<>
			<ProjectNavBar
				selectedTab="documents"
				projectId={projectId}
				pathname={pathname}
				top={{
					left: <MenuSelect projectId={projectId} />,
				}}
			/>
			<div className="size-full flex overflow-hidden rounded-[12px] bg-white/70">
				<AsideMenu
					links={[
						{
							label: 'Договор',
							href: routes.constructionProjectContract(projectId),
						},
					]}
				>
					<AgreementsMenuInner projectId={projectId} />
					<div className="size-full mt-2 flex justify-center px-[12px]">
						<CreateProjectAgreementButton
							projectId={projectId}
							view="outlined-action"
							width="max"
							size="m"
						>
							Доп. соглашение
						</CreateProjectAgreementButton>
					</div>
				</AsideMenu>
				<div className="w-full px-[12px] py-[8px]">{children}</div>
			</div>
		</>
	);
}
