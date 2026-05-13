import { useState } from 'react';

import { FormRow } from '@gravity-ui/components';
import { TextArea } from '@gravity-ui/uikit';
import type { ProjectEntity } from '@manage-easy/sdk/types';
import { NumberInput } from '@manage-easy/ui';
import { Placemark, YMaps, Map as YandexMap } from '@pbe/react-yandex-maps';
import { ProjectAddressProperty } from '../properties/address';
import { ProjectEditableField } from './_base';

export function AddressField({
	project,
}: {
	project: NonNullable<ProjectEntity>;
}) {
	const [address, setAddress] = useState(project.address);
	const [latitude, setLatitude] = useState(project.latitude);
	const [longitude, setLongitude] = useState(project.longitude);
	const [distanceFromMKAD, setDistanceFromMKAD] = useState(
		project.distanceFromMKAD,
	);
	const [cadastralNumber, setCadastralNumber] = useState(
		project.cadastralNumber,
	);
	const handleMapClick = (e: { get: (arg0: string) => number[] }) => {
		const newCoordinates = e.get('coords');
		setLatitude(Number(newCoordinates[0].toFixed(4)));
		setLongitude(Number(newCoordinates[1].toFixed(4)));
	};
	const handlePlacemarkDragEnd = (e: ymaps.MapEvent) => {
		const newCoordinates = e.get('target').geometry.getCoordinates();
		setLatitude(Number(newCoordinates[0].toFixed(4)));
		setLongitude(Number(newCoordinates[1].toFixed(4)));
	};

	return (
		<ProjectEditableField
			title="Адрес объекта"
			field={<ProjectAddressProperty project={project} />}
			project={project}
			values={{
				address,
				latitude,
				longitude,
				distanceFromMKAD,
				cadastralNumber,
			}}
		>
			<div style={{ width: '800px', height: '500px' }}>
				<YMaps>
					<YandexMap
						defaultState={{ center: [latitude, longitude], zoom: 9 }}
						onClick={handleMapClick}
						style={{ width: '100%', height: '100%' }}
					>
						<Placemark
							geometry={[latitude, longitude]}
							options={{
								draggable: true,
							}}
							onDragEnd={handlePlacemarkDragEnd}
						/>
					</YandexMap>
				</YMaps>
			</div>
			<FormRow direction="column" label="Адрес">
				<TextArea
					name="address"
					size="l"
					value={address}
					onUpdate={setAddress}
				/>
			</FormRow>
			<FormRow direction="column" label="Кадастровый номер">
				<TextArea
					name="cadastralNumber"
					size="l"
					value={cadastralNumber}
					onUpdate={setCadastralNumber}
				/>
			</FormRow>
			<FormRow direction="column" label="Расстояние до МКАД">
				<NumberInput
					name="distanceFromMKAD"
					size="l"
					value={distanceFromMKAD}
					onUpdate={(e) => setDistanceFromMKAD(Number(e))}
				/>
			</FormRow>

			<div className="grid grid-cols-2 gap-[16px]">
				<FormRow direction="column" label="Широта">
					<NumberInput
						hideControls
						name="latitude"
						size="l"
						value={latitude}
						onUpdate={(e) => setLatitude(Number(e))}
					/>
				</FormRow>
				<FormRow direction="column" label="Долгота">
					<NumberInput
						hideControls
						name="longitude"
						size="l"
						value={longitude}
						onUpdate={(e) => setLongitude(Number(e))}
					/>
				</FormRow>
			</div>
		</ProjectEditableField>
	);
}
