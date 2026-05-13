'use client';
import { axios } from '@manage-easy/sdk';
import { ScrollArea, ScrollBar, SingleWidget } from '@manage-easy/ui';
import { Placemark } from '@pbe/react-yandex-maps';
import { useQuery } from '@tanstack/react-query';

import { ProjectCadastralNumberProperty } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/properties/cadastral-number';
import { WMO_CODES } from '@/components/(weather)/mapper';
import { useAbility } from '@/lib/casl/components/ability.provider';
import dayjs from '@/lib/dayjs';
import { Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import {
	EditableDefinitionList,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetProject,
	useUpdateProject,
} from '@manage-easy/sdk/hooks/projects';
import { ProjectEntity } from '@manage-easy/sdk/types';
import { YMaps, Map as YandexMap } from '@pbe/react-yandex-maps';
import Image from 'next/image';
import { useCallback, useMemo, useState } from 'react';
import { AddressField } from './about-project/editable-fields/address';
import { ProjectAddressProperty } from './about-project/properties/address';

type FormState = ProjectEntity;

const fetchData = async ({
	latitude,
	longitude,
}: { latitude: number; longitude: number }) => {
	const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
		params: {
			latitude,
			longitude,
			hourly: 'temperature_2m,weathercode',
		},
	});
	return response.data;
};

const formatDate = (date: string) => {
	const day = dayjs(date);
	if (day.isToday()) return 'Сегодня';
	if (day.isTomorrow()) return 'Завтра';

	return day.format('dd').charAt(0).toUpperCase() + day.format('dd').slice(1);
};

export function LocationWidget({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	return (
		<SingleWidget title="Объект" className={className}>
			<div className="flex flex-col gap-[12px]">
				<List projectId={projectId} />
				<MapComponent projectId={projectId} />
				<Weather projectId={projectId} />
			</div>
		</SingleWidget>
	);
}

function Weather({ projectId }: { projectId: number }) {
	const { data: project } = useGetProject(projectId);
	const { data } = useQuery({
		queryKey: ['weather', project?.latitude, project?.longitude],
		queryFn: () =>
			fetchData({
				latitude: project?.latitude ?? 0,
				longitude: project?.longitude ?? 0,
			}),
		staleTime: 3 * 60 * 60 * 1000, // 3 часа
		refetchInterval: 3 * 60 * 60 * 1000, // 3 часа
		refetchOnWindowFocus: false,
		enabled: !!project,
	});

	const dailyTemps: Record<
		string,
		{ temperatures: number[]; weatherCodes: number[] }
	> = useMemo(() => {
		const result: Record<
			string,
			{ temperatures: number[]; weatherCodes: number[] }
		> = {};
		(data ?? []).hourly?.time.forEach((timestamp: string, index: number) => {
			const date = timestamp.split('T')[0];
			if (!result[date]) {
				result[date] = { temperatures: [], weatherCodes: [] };
			}
			result[date].temperatures.push((data ?? []).hourly.temperature_2m[index]);
			result[date].weatherCodes.push((data ?? []).hourly.weathercode[index]);
		});
		return result;
	}, [data]);

	const dailyAverageTemps = Object.entries(dailyTemps).map(
		([date, { temperatures, weatherCodes }]) => {
			const averageTemp = (
				temperatures.reduce((sum, temp) => sum + temp, 0) / temperatures.length
			).toFixed(1);

			const weatherCodeCount: Record<number, number> = {};
			for (const code of weatherCodes) {
				weatherCodeCount[code] = (weatherCodeCount[code] || 0) + 1;
			}

			const mostFrequentWeatherCode = Object.entries(weatherCodeCount).reduce(
				(mostFrequent, [code, count]) => {
					if (count > mostFrequent.count) {
						return { code: Number(code), count };
					}
					return mostFrequent;
				},
				{ code: -1, count: 0 },
			).code;

			return { date, averageTemp, weatherCode: mostFrequentWeatherCode };
		},
	);

	return (
		<div className="px-[48px] pb-[24px]">
			<ScrollArea orientation="horizontal">
				<div className="flex justify-between gap-5 sm:gap-0">
					{dailyAverageTemps.map((weather, idx) => (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
							key={idx}
							className="flex shrink-0 flex-col items-center justify-center gap-1.5"
						>
							<Text
								className={cn({
									'text-[#222426]!': ![0, 6].includes(
										dayjs(weather.date).day(),
									),
									'text-[#f66049]!': [0, 6].includes(dayjs(weather.date).day()),
									'text-(--g-color-base-brand)! font-bold!': dayjs(
										weather.date,
									).isToday(),
								})}
								variant="body-3"
							>
								{formatDate(weather.date)}
							</Text>
							<div className="flex flex-col items-center justify-center gap-1.5">
								<Image
									width={40}
									height={40}
									src={WMO_CODES[weather.weatherCode]?.icon}
									alt={WMO_CODES[weather.weatherCode]?.icon as string}
								/>
								<Text className="text-[#939cb0]!" variant="body-2">
									{dayjs(weather.date).format('DD MMM').replace('.', '')}
								</Text>
								<Text variant="body-3" className="font-medium!">
									{Number(weather.averageTemp) > 0
										? `+${weather.averageTemp}`
										: weather.averageTemp}
									&deg;
								</Text>
							</div>
						</div>
					))}
				</div>
				<ScrollBar orientation="horizontal" />
			</ScrollArea>
		</div>
	);
}

function List({ projectId }: { projectId: number }) {
	const { data: project } = useGetProject(projectId);
	const { mutateAsync: updateProject, isPending } = useUpdateProject();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProject({
				id: projectId,
				data: {
					...values,
					clientId: values.client?.id ?? undefined,
				},
			});
		},
		[projectId, updateProject],
	);

	const ability = useAbility();

	if (!project) return null;

	return (
		<EditableDefinitionList
			className="px-[20px] pt-[16px]"
			entity={project}
			onSave={onSave}
			isLoading={isPending}
			nameMaxWidth={200}
			items={[
				{
					name: 'Адрес объекта',
					content: ability.can('update', 'Project', 'address') ? (
						<AddressField project={project} />
					) : (
						<ProjectAddressProperty project={project} />
					),
					paths: [
						'address',
						'latitude',
						'longitude',
						'distanceFromMKAD',
						'cadastralNumber',
					],
				},
				{
					name: 'Кадастровый номер',
					content: (
						<ProjectCadastralNumberProperty
							cadastralNumber={project.cadastralNumber}
						/>
					),
					form: ability.can('update', 'Project', 'cadastralNumber') ? (
						<TextInputEditableField<FormState>
							name="cadastralNumber"
							placeholder="Кадастровый номер"
							path="cadastralNumber"
						/>
					) : undefined,
					paths: ['cadastralNumber'],
				},
			]}
		/>
	);
}

function MapComponent({ projectId }: { projectId: number }) {
	const { data: geometry } = useGetProject(projectId, {
		query: {
			select: (data) => [data.latitude, data.longitude],
		},
	});

	const [placemarkPosition] = useState<[number, number] | null>(
		geometry as [number, number],
	);

	if (!geometry) return null;

	return (
		<div className="px-[20px]">
			<YMaps>
				<YandexMap
					width="100%"
					height="300px"
					defaultState={{ center: geometry, zoom: 8 }}
				>
					{placemarkPosition && <Placemark geometry={placemarkPosition} />}
				</YandexMap>
			</YMaps>
		</div>
	);
}
