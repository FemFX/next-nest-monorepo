'use client';
import { LinkArchitecturalProjectButton } from '@/app-configuration/create-buttons/link-architectural-project-button';
import { AsideMenu } from '@/components/aside-menu';
import { Divider } from '@gravity-ui/uikit';
import { useGetArchitecturalProjects } from '@manage-easy/sdk/hooks/architecturalProjects';

export const Menu = ({ projectId }: { projectId: number }) => {
	const { data } = useGetArchitecturalProjects({
		projectId,
		isArchived: false,
	});
	const excludeIds = (data ?? []).map((item) => item.id);

	return (
		<AsideMenu
			links={(data ?? []).map((item) => ({
				href: `/projects/construction/${projectId}/design/${item.id}`,
				label: item.title,
			}))}
		>
			<Divider />
			<div className="size-full mt-2 flex justify-center px-[12px]">
				<LinkArchitecturalProjectButton
					excludeIds={excludeIds}
					projectId={projectId}
				/>
			</div>
		</AsideMenu>
	);
};
