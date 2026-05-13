'use client';
import dayjs from '@/lib/dayjs';
import ruLocale from '@fullcalendar/core/locales/ru';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import { ArrowLeft, ArrowRight } from '@gravity-ui/icons';
import { Button, Icon, Text, Tooltip } from '@gravity-ui/uikit';
import { useGetPlanPayments } from '@manage-easy/sdk/hooks/planPayments';
import { PlanPaymentEntity, PlanPaymentType } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useRef, useState } from 'react';

const plugins = [dayGridPlugin];
const locales = [ruLocale];

type PlanPaymentEvent = {
	id: number;
	amount: number;
	title: string;
	type: PlanPaymentType;
	date: string;
	accountId: string | null;
	accountTitle?: string | null;
};

function groupPlanPayments(payments: PlanPaymentEntity[]): PlanPaymentEvent[] {
	const grouped = new Map<string, PlanPaymentEvent>();
	const filteredPayments = payments.filter((p) => !!p.date);
	for (const payment of filteredPayments) {
		const key = `${payment.date}-${payment.accountId || payment.title}`;

		if (!grouped.has(key)) {
			grouped.set(key, {
				accountId: payment.accountId
					? String(payment.accountId)
					: payment.title,
				amount: payment.amount,
				title: String(payment.amount),
				date: dayjs(payment.date).format('YYYY-MM-DD').toString(),
				id: payment.id,
				type: payment.type,
				accountTitle: payment.accountTitle || payment.title,
			});
		} else {
			// biome-ignore lint/style/noNonNullAssertion: <explanation>
			const existing = grouped.get(key)!;

			const newAmount =
				existing.type === PlanPaymentType.Income
					? existing.amount
					: -existing.amount;
			const paymentAmount =
				payment.type === PlanPaymentType.Income
					? payment.amount
					: -payment.amount;
			const updatedAmount = newAmount + paymentAmount;

			let newType = existing.type;
			if (Math.abs(payment.amount) > Math.abs(existing.amount)) {
				newType = payment.type;
			}

			grouped.set(key, {
				...existing,
				amount: Math.abs(updatedAmount),
				title: String(Math.abs(updatedAmount)),
				type: newType,
			});
		}
	}

	return Array.from(grouped.values());
}

export function PlanPaymentsCalendar() {
	const calendarRef = useRef<FullCalendar>(null);
	const [calendarTitle, setCalendarTitle] = useState('');

	const { data } = useGetPlanPayments();

	const events = groupPlanPayments(data ?? []);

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
				plugins={plugins}
				locales={locales}
				initialView="dayGridMonth"
				height="450px"
				headerToolbar={false}
				ref={calendarRef}
				datesSet={handleDatesSet}
				eventBorderColor="transparent"
				eventBackgroundColor="transparent"
				eventContent={(eventInfo) => {
					const eventDate = dayjs(eventInfo.event.start).format('YYYY-MM-DD');
					const relatedEvents = events.filter(
						(event) => event.date === eventDate,
					);

					return (
						<Tooltip
							openDelay={0}
							content={relatedEvents.map((event) => (
								<div key={event.id} className="flex justify-between gap-6">
									<div
										className={`text-sm ${
											event.type === PlanPaymentType.Income
												? 'text-green-400!'
												: 'text-red-400!'
										}`}
									>
										{event.type === PlanPaymentType.Income ? '+' : '-'}
										{formatPrice(event.amount)}
									</div>
									<div>{event.accountTitle}</div>
								</div>
							))}
						>
							<div
								className={`px-2 py-0.5 rounded-md text-white text-sm ${
									eventInfo.event.extendedProps.type === PlanPaymentType.Income
										? 'bg-green-400'
										: 'bg-red-400'
								}`}
							>
								{eventInfo.event.extendedProps.type === PlanPaymentType.Income
									? '+'
									: '-'}
								{eventInfo.event.title}
							</div>
						</Tooltip>
					);
				}}
				dayCellClassNames={(arg) => {
					const formattedDate = dayjs(arg.date).format('YYYY-MM-DD');

					// const isIncome = events.some(event => event.date === formattedDate && event.type === PlanPaymentType.Income);
					const isOutcome = events.some(
						(event) =>
							event.date === formattedDate &&
							event.type === PlanPaymentType.Outcome,
					);

					// if (isIncome) return 'bg-green-100!';
					if (isOutcome) return 'bg-red-100!';
					return '';
				}}
			/>
		</div>
	);
}
