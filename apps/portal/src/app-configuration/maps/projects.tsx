'use client';

import { useMemo, useState } from 'react';

import { Xmark } from '@gravity-ui/icons';
import { DefinitionList } from '@gravity-ui/uikit';
import { Button, Card, Icon, Text } from '@gravity-ui/uikit';
import { useGetProject, useGetProjects } from '@manage-easy/sdk/hooks/projects';
import {
	type ProjectEntity,
	ProjectStatus,
	Role,
} from '@manage-easy/sdk/types';
import {
	Clusterer,
	GeoObject,
	Map as YMap,
	YMaps,
} from '@pbe/react-yandex-maps';
import Image from 'next/image';

import { ProjectsCollectionWrapper } from '@/app-configuration/collection-wrappers/project-collection-wrapper';
import { Link } from '@/components/ui/link';
import { LinkButton } from '@/components/ui/link-button';
import { UserLink } from '@/components/ui/user-link';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { filterItems, fuseOptions } from '@/utils/fuse';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { formatDateDefault } from '@manage-easy/utils';
import { useQueryState } from 'nuqs';
import { ProjectStatusLabel } from '../labels/project-status';

function MapObject({
	project,
	onClick,
}: {
	project: ProjectEntity;
	onClick: () => void;
}) {
	return (
		<GeoObject
			geometry={{
				type: 'Point',
				coordinates: [project.latitude, project.longitude],
			}}
			options={{
				iconColor:
					project.status === ProjectStatus.Completed ? '#79b26c' : '#ff9a00',
				iconPieChartStrokeWidth: 3,
				openBalloonOnClick: true,
				iconPieChartCaptionMaxWidth: 200,
				iconPieChartCoreRadius: 58,
				iconImageSize: [44, 50],
				preset:
					project.status === ProjectStatus.Completed
						? 'islands#blueHomeCircleIcon'
						: 'islands#blueRepairShopCircleIcon',
			}}
			properties={{
				hintContent: project.title,
			}}
			onClick={onClick}
		/>
	);
}

function ProjectModal({
	projectId,
	onClose,
}: {
	projectId: number;
	onClose: () => void;
}) {
	const { data } = useGetProject(projectId);

	// const stage = project?.stages.find(
	//   (e) => e.status === ProjectStageStatus.InProgress
	// )?.title

	const manager = data?.members.find(
		(member) => member.user.role === Role.Manager,
	);
	const architect = data?.members.find(
		(member) => member.user.role === Role.Architect,
	);
	const foreman = data?.members.find(
		(member) => member.user.role === Role.Foreman,
	);
	const ability = useAbility();

	const openYandexMapsRoute = () => {
		if (data?.latitude && data?.longitude) {
			const routeUrl = `https://yandex.ru/maps/?rtext=~${data.latitude},${data.longitude}&rtt=auto`;
			window.open(routeUrl, '_blank');
		}
	};

	return (
		<Card
			view="raised"
			className="absolute right-6 top-6 z-10 w-[350px] overflow-hidden"
		>
			<div className="relative border-b border-black/10">
				<div className="absolute right-4 top-4 z-10">
					<Button
						className="bg-black/50!"
						pin="circle-circle"
						size="m"
						view="outlined"
						onClick={onClose}
					>
						<Icon className="text-white!" data={Xmark} size={14} />
					</Button>
				</div>
				{data?.coverId && (
					<div className="relative mb-4 overflow-hidden rounded-[16px]">
						<div className="relative h-[200px] w-full shadow-[0_4px_60px_#00000040]">
							<Image
								src={getStorageObjectViewUrl(data.coverId)}
								width={1920}
								height={1080}
								alt={data.title}
								className="size-full absolute left-0 top-0 block blur-[10px]"
							/>
							<Image
								src={getStorageObjectViewUrl(data.coverId)}
								width={1920}
								height={1080}
								alt={data.title}
								className="z-3 relative mx-auto my-0 block h-full object-contain object-center transition-[0.25s]"
							/>
						</div>
					</div>
				)}
			</div>
			<div className="flex justify-between gap-2 p-[16px]">
				<Text variant="subheader-2">{data?.title ?? 'Загрузка...'}</Text>
				{/*{stage ? <Label>{stage}</Label> : null}*/}
			</div>
			<div className="w-full px-[16px] pb-[16px]">
				<DefinitionList responsive>
					<DefinitionList.Item name="Статус">
						{data ? <ProjectStatusLabel value={data.status} /> : undefined}
					</DefinitionList.Item>
					<DefinitionList.Item name="Крайний срок">
						{data ? formatDateDefault(data.deadline) : undefined}
					</DefinitionList.Item>
					<DefinitionList.Item name="Адрес">
						{data ? (
							<div className="text-right">{data.address}</div>
						) : undefined}
					</DefinitionList.Item>
					<DefinitionList.Item name="Клиент">
						{data?.client ? (
							<Link href={routes.counterparty(data?.client.id)}>
								{data?.client?.title}
							</Link>
						) : undefined}
					</DefinitionList.Item>
					<DefinitionList.Item name="Менеджер по продажам">
						{manager ? <UserLink user={manager.user} /> : undefined}
					</DefinitionList.Item>
					<DefinitionList.Item name="Архитектор">
						{architect ? <UserLink user={architect.user} /> : undefined}
					</DefinitionList.Item>
					<DefinitionList.Item name="Прораб">
						{foreman ? <UserLink user={foreman.user} /> : undefined}
					</DefinitionList.Item>
				</DefinitionList>
			</div>
			<div className="flex gap-2 border-t border-t-neutral-300 px-[16px] py-[12px]">
				<LinkButton
					view="action"
					width="max"
					href={routes.constructionProject(projectId)}
				>
					Открыть
				</LinkButton>
				<Button onClick={openYandexMapsRoute}>Проложить маршрут</Button>
			</div>
		</Card>
	);
}

export function ProjectsMap() {
	const [query] = useQueryState('query', {
		defaultValue: '',
	});
	const [projectId, setProjectId] = useState<null | number>(null);

	const { data, isLoading } = useGetProjects();
	const filteredData = useMemo(
		() => filterItems(data ?? [], query, fuseOptions),
		[data, query],
	);
	return (
		<ProjectsCollectionWrapper
			isEmpty={!isLoading && filteredData?.length === 0}
			className="rounded-[8px]"
		>
			<div className="size-full relative flex flex-col justify-between overflow-hidden rounded-[8px] bg-white p-[16px]">
				<YMaps query={{ load: 'package.full' }}>
					<YMap
						height="100%"
						width="100%"
						defaultState={{
							center: [55.76, 37.64],
							zoom: 8,
						}}
					>
						<Clusterer>
							{filteredData?.map((project) => (
								<MapObject
									key={project.id}
									project={project}
									onClick={() => setProjectId(project.id)}
								/>
							))}
						</Clusterer>
					</YMap>
				</YMaps>
				{projectId ? (
					<ProjectModal
						projectId={projectId}
						onClose={() => setProjectId(null)}
					/>
				) : null}
			</div>
		</ProjectsCollectionWrapper>
	);
}
