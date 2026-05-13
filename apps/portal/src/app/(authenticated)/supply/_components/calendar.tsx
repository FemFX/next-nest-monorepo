'use client';
import { OrderModal } from '@/app-configuration/modals/supply-order-details';
import NiceModal from '@ebay/nice-modal-react';
import ruLocale from '@fullcalendar/core/locales/ru';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import { ArrowLeft, ArrowRight } from '@gravity-ui/icons';
import { Button, Icon, Text } from '@gravity-ui/uikit';
import { useGetSupplyOrderDeliveryEvents } from '@manage-easy/sdk/hooks/supplyOrders';

import { useRef, useState } from 'react';

const plugins = [dayGridPlugin];
const locales = [ruLocale];

export function DeliveryCalendar({ projectId }: { projectId?: number }) {
	const calendarRef = useRef<FullCalendar>(null);
	const [calendarTitle, setCalendarTitle] = useState('');
	// TODO: projectId
	const { data: events } = useGetSupplyOrderDeliveryEvents();
	// Обработчики для кнопок
	const handlePrev = () => {
		const calendarApi = calendarRef.current?.getApi();
		if (calendarApi) {
			calendarApi.prev();
		}
	};

	const handleNext = () => {
		const calendarApi = calendarRef.current?.getApi();
		if (calendarApi) {
			calendarApi.next();
		}
	};

	const handleToday = () => {
		const calendarApi = calendarRef.current?.getApi();
		if (calendarApi) {
			calendarApi.today();
		}
	};

	const handleDatesSet = (arg: { view: { title: string } }) => {
		setCalendarTitle(arg.view.title);
	};

	return (
		<div className="mb-5!">
			<div className="mb-4 flex items-center justify-between gap-2">
				<Text variant="header-2">{calendarTitle}</Text>

				<div className="flex items-center gap-2">
					<Button onClick={handlePrev} view="action" size="m">
						<Icon data={ArrowLeft} size={12} />
					</Button>
					<Button onClick={handleToday} view="action" size="m">
						Сегодня
					</Button>
					<Button onClick={handleNext} view="action" size="m">
						<Icon data={ArrowRight} size={12} />
					</Button>
				</div>
			</div>
			<FullCalendar
				// biome-ignore lint/suspicious/noExplicitAny: <explanation>
				events={(events as any) ?? []}
				eventClick={(clickInfo: { event: { id: string } }) =>
					NiceModal.show(OrderModal, { orderId: Number(clickInfo.event.id) })
				}
				plugins={plugins}
				locales={locales}
				initialView="dayGridMonth"
				height="450px"
				headerToolbar={false}
				ref={calendarRef}
				datesSet={handleDatesSet}
				// biome-ignore lint/suspicious/noExplicitAny: <explanation>
				eventContent={(eventInfo: { event: any }) => {
					return (
						<div className="cursor-pointer! flex flex-col">
							<strong>{eventInfo.event.title}</strong>
							<span>Проект {eventInfo.event.extendedProps.projectTitle}</span>
							{/* <Link href={routes.constructionProject(eventInfo.event.extendedProps.projectId)} onClick={e => e.stopPropagation()} className="text-white! text-xs">Проект {eventInfo.event.extendedProps.projectTitle}</Link> */}
						</div>
					);
				}}
			/>
		</div>
	);
}
