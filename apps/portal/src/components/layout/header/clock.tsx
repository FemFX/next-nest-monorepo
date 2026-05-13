'use client';

import dayjs from '@/lib/dayjs';
import { useEffect, useState } from 'react';

export function Clock() {
	const [time, setTime] = useState(new Date());

	useEffect(() => {
		const timerId = setInterval(() => {
			setTime(new Date());
		}, 1000);

		return () => {
			clearInterval(timerId);
		};
	}, []);

	return (
		<div className="rounded-[8px] bg-white px-[12px] py-[8px] text-[16px] font-semibold text-black max-md:hidden">
			{dayjs(time).format('HH:mm')}
		</div>
	);
}
