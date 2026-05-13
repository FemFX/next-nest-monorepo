export function AddEstimateItemHeader() {
	return (
		<div className="relative grid grid-cols-[minmax(180px,1fr)_210px_210px_210px] justify-between rounded-[8px] border border-[#97B4FF]/50 bg-white px-[26px] py-[16px] text-[13px] font-semibold leading-[14px] text-black/75">
			<div className="size-full relative box-border flex flex-[0_0_100px] content-center items-center gap-3 pl-2.5 pr-[22px]">
				<div>Работы</div>
			</div>
			<div className="relative box-border flex size-full flex-[0_0_210px] content-center items-center justify-end pr-[22px] text-right [&>span]:text-right">
				Стоимость работ
			</div>
			<div className="relative box-border flex size-full flex-[0_0_210px] content-center items-center justify-start pl-5 pr-[22px] text-left [&>span]:text-left">
				Стоимость материалов
			</div>
			<div className="relative box-border flex size-full flex-[0_0_210px] content-center items-center justify-end pr-[26px] text-right [&>span]:text-right">
				Прочие расходы
			</div>
		</div>
	);
}
