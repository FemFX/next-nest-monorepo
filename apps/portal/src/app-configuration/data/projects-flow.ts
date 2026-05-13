import { Material } from '@/app-configuration/mappers/material';
import { Storey } from '@/app-configuration/mappers/storey';

interface HouseProject {
	porchesArea: number;
	terracesArea: number;
	numberOfRadiators: number;
	numberOfPexPoints: number;
	numberOfDrainagePoints: number;
	metallicEbbOnTheBaseColor: string; // белый/коричневый
	balconiesArea: number;
	windowsArea: number;
	drainageSystemColor: string; // белый, коричневый, графит;
	hemlinesRoofOverhangsColor: string; // коричневый/белый;
	roofType: string;
	roofColor: string;
	storey: Storey;
}

interface ProjectFlowRenderContext {
	project: HouseProject;
	flex: <T>(
		value: T,
		config: {
			specifications?: number[];
			show?: boolean;
		},
	) => T | null;
}
type ProjectFlowChapter = {
	name: string;
	paragraphs: (
		| {
				type?: 'simple';
				name: string;
				lines: (string | null)[];
		  }
		| {
				type: 'select';
				variants: {
					name: string;
					isActive: boolean;
					lines: (string | null)[];
				}[];
		  }
		| string
		| null
	)[];
} | null;
export interface ProjectFlow {
	id: string;
	material: Material;
	name: string;
	specifications: {
		names: string[];
		chapters: (
			context: ProjectFlowRenderContext,
		) => (ProjectFlowChapter | null)[];
	};
}

// common
const stoneNames = ['Стандарт', 'Оптимальная', 'Премиум', 'White-Box'];

function slabFoundation({ project }: ProjectFlowRenderContext) {
	return {
		name: 'Фундамент',
		paragraphs: [
			{
				name: `Монолитная утепленная железобетонная плита ${
					project.storey === Storey.One ? '250' : '300'
				} мм`,
				lines: [
					'песчаная подушка 200 мм на геотекстильном основании',
					'теплоизоляция сплошная под всей конструкцией и по периметру фундамента ЭППС 50 мм',
					'пространственный арматурный каркас (диаметр 8, 12 мм) шаг 200 мм',
					'бетон марки М300 (B22.5) сертифицированный',
				],
			},
			{
				name: 'Закладные для ввода в дом инженерных коммуникаций (до 10 погонных метров)',
				lines: [
					'закладные для ввода в дом электричества труба ПНД 50мм',
					'закладные для ввода в дом водоснабжения труба ПНД 50мм',
					'закладные для вывода из дома канализации труба ПНД 110мм',
				],
			},
		],
	};
}
const stoneBox: (
	context: ProjectFlowRenderContext,
	config: {
		externalWalls: string;
		internalWalls: string;
		partitions: string;
		material: Material;
	},
) => ProjectFlowChapter = (
	{ project, flex },
	{ externalWalls, internalWalls, material, partitions },
) => ({
	name:
		project.storey === Storey.One
			? 'Первый этаж'
			: Storey.Two
				? 'Первый и второй этажи'
				: 'Первый и мансардный этажи',
	paragraphs: [
		{
			name: 'Силовой каркас',
			lines: [
				'рулонная гидроизоляция Стеклоизол ТПП',
				'выравнивающий слой: цементно-песчаная смесь',
				flex(
					'армирование кладки: первый и каждый третий ряд блоков арматура 8 мм',
					{
						show: material === Material.AeratedConcrete,
					},
				),
				material === Material.AeratedConcrete
					? 'тонкошовная кладка на специализированный клей'
					: 'кладка на клей',
				`внешние несущие стены: ${externalWalls}`,
				`внутренние несущие стены: ${internalWalls}`,
				flex(`перегородки: ${partitions}`, {
					specifications: [2, 3, 4],
				}),
			],
		},
		flex(
			{
				name: 'Межэтажное перекрытие',
				lines: [
					'перекрытие из готовых пустотных ж/б плит',
					'монолитные участки (бетон М300, двойной армированный каркас, ø 12 мм, шаг 200 мм, усиления по проекту)',
				],
			},
			{
				show: project.storey !== Storey.One,
			},
		),
		flex(
			{
				name: 'Чердачное перекрытие',
				lines: [
					'балки усиленные 50х200 мм с расстоянием между балок не более 580 мм',
				],
			},
			{ show: project.storey !== Storey.Mansard },
		),
		{
			name: 'Крепежные элементы',
			lines: ['гвоздь строительный', 'саморез', 'шпильки'],
		},
		flex(
			{
				name: 'Межэтажная лестница',
				lines: ['межэтажная монолитная ж/б лестница (по проекту)'],
			},
			{
				specifications: [3, 4],
				show: project.storey !== Storey.One,
			},
		),
		{
			name: 'Стойки опорные (террас, крылец, балконов)',
			lines: ['профильная стальная труба 100х100х3 мм'],
		},
		{
			name: 'Высоты этажей',
			lines: [
				flex('1 этаж: высота 3 м', {
					show: project.storey === Storey.One,
				}),
				flex('1 этаж: высота 3 м', {
					show: project.storey !== Storey.One,
				}),
				flex('2 этаж: высота 2.8 м', {
					show: project.storey !== Storey.One,
				}),
			],
		},
	],
});
const frameBox: (context: ProjectFlowRenderContext) => ProjectFlowChapter = ({
	project,
	flex,
}) => ({
	name:
		project.storey === Storey.One
			? 'Первый этаж'
			: Storey.Two
				? 'Первый и второй этажи'
				: 'Первый и мансардный этажи',
	paragraphs: [
		{
			name: 'Обвязка свай и цокольное перекрытие',
			lines: [
				'усиленная обвязка из бруса 150х200 мм (из строенной доски 50*200 мм)',
				'черновой пол первого этажа: доска 25х100 мм шаг 1/3',
			],
		},
		{
			name: 'Пол первого этажа',
			lines: [
				'утеплитель: базальтовый утеплитель, толщина 200 мм',
				'усиленные балки цокольного перекрытия из доски 50х200 мм, расстояние между балок не более 580 мм',
			],
		},
		{
			name: 'Внутренние несущие стены',
			lines: [
				'строганная доска камерной сушки 45х145 мм',
				'утеплитель: базальтовый утеплитель, толщина 100 мм',
			],
		},
		{
			name: 'Перегородки',
			lines: [
				'строганная доска камерной сушки 45х95 мм',
				'утеплитель: базальтовый утеплитель, толщина 100 мм',
			],
		},
		{
			name: 'Наружные стены',
			lines: [
				'стойки, промежуточные раскосы: строганная доска камерной сушки 45х145/20х145 мм',
				flex(
					'горизонтальная обрешётка под перекрестное утепление внутри: брусок 45х45 мм',
					{ specifications: [3] },
				),
				flex('утеплитель: базальтовый утеплитель, толщина 150 мм', {
					specifications: [1],
				}),
				flex(
					'утеплитель: базальтовый утеплитель, толщина 200 мм (перекрестное утепление 50+150мм)',
					{ specifications: [2, 3] },
				),
			],
		},
		flex(
			{
				name: 'Межэтажное перекрытие',
				lines: [
					'балки усиленные: строганная доска камерной сушки 45х195 мм, с расстоянием между балок не более 580 мм',
					flex('утеплитель: базальтовый утеплитель, толщина 50 мм', {
						specifications: [1],
					}),
					flex('утеплитель: базальтовый утеплитель, толщина 100 мм', {
						specifications: [2, 3],
					}),
				],
			},
			{ show: project.storey !== Storey.One },
		),
		flex(
			{
				name: 'Чердачное перекрытие',
				lines: [
					'балки усиленные 50х200 с расстоянием между балок не более 580 мм ',
				],
			},
			{ show: project.storey !== Storey.Mansard },
		),
		{
			name: 'Стропильная система',
			lines: [
				'мауэрлат (обвязка под стропила): наборная балка 145х90 мм камерной сушки',
				`стропила: доска ${
					project.storey === Storey.Mansard ? '50x200' : '50х150'
				} мм, с шагом 580 мм`,
				'затяжки, раскосы, подпорки 50x150 мм',
				'контробрешетка: брусок 50x50 мм',
				'обрешетка 25x100 мм шаговая',
			],
		},
		{
			name: 'Антисептирование',
			lines: [
				'силовой каркас и стропильная система антисептируются биозащитным составом Neomid 430 ECO',
			],
		},
		{
			name: 'Крепежные элементы',
			lines: ['гвоздь строительный', 'саморез', 'шпильки'],
		},
		flex(
			{
				name: 'Межэтажная лестница',
				lines: [
					'техническая (временная) одномаршевая лестница из доски 50х150 мм (±10 мм) естественной влажности',
				],
			},
			{
				show: project.storey !== Storey.One,
			},
		),
		{
			name: 'Высоты этажей',
			lines: [
				flex('1 этаж: 2.7 м чистовая высота', {
					show: project.storey === Storey.One,
				}),
				flex('1 этаж: 2.7 м чистовая высота', {
					show: project.storey !== Storey.One,
				}),
				flex('2 этаж: 2.5 м чистовая высота', {
					show: project.storey !== Storey.One,
				}),
			],
		},
	],
});
const stoneRoof: (context: ProjectFlowRenderContext) => ProjectFlowChapter = ({
	project,
	flex,
}) => ({
	name: 'Кровля',
	paragraphs: [
		{
			name: 'Тип кровли',
			lines: [`${project.roofType}, в соответствии с выбранным проектом`],
		},
		{
			name: 'Стропильная система',
			lines: [
				'пиломатериал антисептируются биозащитным составом Neomid 430 ECO',
				'мауэрлат (обвязка под стропила): наборная балка сдвоенная доска 50х200 мм',
				`стропила: высококачественная доска ${
					project.storey === Storey.Mansard ? '50x200' : '50х150'
				} мм, с шагом не более 580 мм`,
				'контробрешетка: брусок 50х50 мм',
				'обрешётка: доска обрезная 25х100 мм с шагом 350 мм',
			],
		},
		{
			name: 'Кровельное покрытие',
			lines: [
				`металлочерепица (покрытие Satin)/Т05 (покрытие полиэстер), толщина 0.5 мм, цвет: ${project.roofColor}`,
			],
		},
		{
			name: 'Коньковый элемент',
			lines: ['прямой', 'цвет в соответствии с цветом кровли'],
		},
		{
			name: 'Гидроизоляция кровли',
			lines: [
				'устройство специализированных мембранных пленок JUTA Ютафол',
				'лента соединительная двухсторонняя бутил-каучуковая',
			],
		},
		{
			name: 'Пароизоляция кровли',
			lines: [
				'устройство специализированных мембранных пленок JUTA Ютафол',
				'лента соединительная двухсторонняя бутил-каучуковая',
			],
		},
		flex(
			{
				name: 'Утепление чердачного перекрытия',
				lines: ['базальтовый утеплитель, толщина 200 мм'],
			},
			{
				specifications: [3, 4],
			},
		),
		flex(
			{
				name: 'Утепление кровли',
				lines: ['базальтовый утеплитель, толщина 200 мм'],
			},
			{
				specifications: [3, 4],
			},
		),
		flex(
			{
				name: 'Подшив свесов кровли',
				lines: [
					'вентилируемая перфорированная панель',
					`цвет: ${project.hemlinesRoofOverhangsColor}`,
				],
			},
			{
				specifications: [3, 4],
			},
		),
		{
			name: 'Ширина свеса карниза',
			lines: ['500 мм от стены'],
		},
		flex(
			{
				name: 'Водосточная система',
				lines: [
					'пластиковая водосточная система',
					'установка до цокольного перекрытия',
					`цвет: ${project.drainageSystemColor}`,
				],
			},
			{
				specifications: [3, 4],
			},
		),
	],
});
const frameRoof: (context: ProjectFlowRenderContext) => ProjectFlowChapter = ({
	project,
	flex,
}) => ({
	name: 'Кровля',
	paragraphs: [
		{
			name: 'Тип кровли',
			lines: [`${project.roofType}, в соответствии с выбранным проектом`],
		},
		{
			name: 'Кровельное покрытие',
			lines: [
				`металлочерепица (покрытие Satin)/Т05 (покрытие полиэстер), толщина 0.5 мм, цвет: ${project.roofColor}`,
			],
		},
		{
			name: 'Коньковый элемент',
			lines: ['прямой', 'цвет в соответствии с цветом кровли'],
		},
		{
			name: 'Гидроизоляция кровли',
			lines: [
				'устройство специализированных мембранных пленок JUTA Ютафол',
				'лента соединительная',
			],
		},
		{
			name: 'Пароизоляция кровли',
			lines: [
				'устройство специализированных мембранных пленок JUTA Ютафол',
				'лента соединительная',
			],
		},
		{
			name: 'Утепление чердачного перекрытия',
			lines: ['базальтовый утеплитель, толщина 200 мм'],
		},
		flex(
			{
				name: 'Подшив свесов кровли',
				lines: [
					'вентилируемая перфорированная панель',
					`цвет: ${project.hemlinesRoofOverhangsColor}`,
				],
			},
			{ specifications: [2, 3] },
		),
		{
			name: 'Ширина свеса карниза',
			lines: ['500 мм от стены'],
		},
		flex(
			{
				name: 'Водосточная система',
				lines: [
					'пластиковая водосточная система',
					'установка до цокольного перекрытия',
					`цвет: ${project.drainageSystemColor}`,
				],
			},
			{ specifications: [2, 3] },
		),
	],
});
const stoneWindowsAndDoors: (
	context: ProjectFlowRenderContext,
) => ProjectFlowChapter = ({ project, flex }) => ({
	name: 'Окна и Двери',
	paragraphs: [
		{
			name: 'Окна',
			lines: [
				'энергоэффективные окна белого цвета с 2-х камерным стеклопакетом Rehau Grazio, согласно проекту',
				`площадь окон: не более ${project.windowsArea} м² (1.25 м² на каждые 10 м² площади дома)`,
				flex('оконный отлив: металлический, белый цвет', {
					specifications: [3, 4],
				}),
				flex('москитные сетки на поворотно-откидную створку', {
					specifications: [3, 4],
				}),
			],
		},
		{
			name: 'Двери',
			lines: [
				flex(
					'дверь входная металлическая утепленная дверь, производство Россия',
					{
						specifications: [3, 4],
					},
				),
				flex('ПВХ балконная дверь (при наличии в проекте)', {
					specifications: [3, 4],
					show: project.balconiesArea > 0,
				}),
			],
		},
	],
});
const frameWindowsAndDoors: (
	context: ProjectFlowRenderContext,
) => ProjectFlowChapter = ({ project, flex }) => ({
	name: 'Окна и Двери',
	paragraphs: [
		{
			name: 'Окна',
			lines: [
				'энергоэффективные окна белого цвета с 2-х камерным стеклопакетом Rehau Grazio',
				`площадь окон: не более ${project.windowsArea} м² (1.25 м² на каждые 10 м² площади дома)`,
				flex('оконный отлив: металлический, белый цвет', {
					specifications: [2, 3],
				}),
				flex('москитные сетки на поворотно-откидную створку', {
					specifications: [2, 3],
				}),
				flex('подоконники ПВХ шириной 200 мм', {
					specifications: [2, 3],
				}),
			],
		},
		flex(
			{
				name: 'Двери',
				lines: [
					'дверь входная металлическая утепленная дверь, производство Россия',
					flex('ПВХ балконная дверь (при наличии в проекте)', {
						show: project.balconiesArea > 0,
					}),
					flex('ПВХ террасная дверь (при наличии в проекте)', {
						show: project.terracesArea > 0,
					}),
					'одностворчатые ламинированные глухие гладкие межкомнатные двери с установкой петель, замков и ручек',
				],
			},
			{
				specifications: [2, 3],
			},
		),
	],
});
const stoneExteriorDecoration: (
	context: ProjectFlowRenderContext,
) => ProjectFlowChapter = ({ project, flex }) =>
	flex(
		{
			name: 'Наружная отделка',
			paragraphs: [
				{
					name: 'Отделка фасада',
					lines: [
						'отделка фасада в соответствии с проектными решениями',
						'монтаж по деревянной обрешетке 25х100 мм (по необходимости)',
						`металлический отлив по цоколю, цвет: ${project.metallicEbbOnTheBaseColor}`,
					],
				},
			],
		},
		{ specifications: [3, 4] },
	);
const stoneInteriorDecoration: (
	context: ProjectFlowRenderContext,
) => ProjectFlowChapter = ({ project, flex }) =>
	flex(
		{
			name: 'Внутренняя отделка',
			paragraphs: [
				{
					name: 'Стены и перегородки',
					lines: [
						'в с/у и тех. помещениях - цементно-песчаная штукатурка, в остальных - механизированная гипсовая штукатурка ',
					],
				},
				{
					name: 'Оконные откосы и дверные проёмы',
					lines: ['гипсовая штукатурка'],
				},
				{
					name: 'Полы',
					lines: [
						'механизированная полусухая стяжка первого этажа',
						flex('механизированная полусухая стяжка второго этажа', {
							show: project.storey !== Storey.One,
						}),
						'толщина стяжки 50-60 мм',
					],
				},
			],
		},
		{ specifications: [4] },
	);
const stoneEngineeringCommunities: (
	context: ProjectFlowRenderContext,
) => ProjectFlowChapter = ({ project, flex }) => ({
	name: 'Инженерные коммуникации',
	paragraphs: [
		flex(
			{
				name: 'Водоснабжение',
				lines: [
					`монтаж труб из сшитого полиэтилена (Pex) с выводом в местах установки сантехнического оборудования с кранами (скрытая разводка), ${project.numberOfPexPoints} точек`,
					'электрический накопительный водонагреватель Thermex 100 л.',
				],
			},
			{ specifications: [4] },
		),
		flex(
			{
				name: 'Канализация',
				lines: [
					`водоотведение: монтаж ПВХ труб канализации 110 мм и 50 мм с выводом в местах установки сантехнического оборудования (разводка в зависимости от планировочных решений), ${project.numberOfDrainagePoints} точек`,
				],
			},
			{ specifications: [4] },
		),
		{
			name: 'Отопление',
			lines: [
				flex(
					'монтаж труб из сшитого полиэтилена (Pex) с нижним подключением стальных панельных радиаторов Rommer, оборудованных индивидуальными терморегуляторами (скрытая разводка)',
					{ specifications: [4] },
				),
				flex(
					'электрический отопительный котёл Stout со встроенным насосом, группой безопасности и расширительным баком в соответствии с теплотехническими характеристиками',
					{ specifications: [4] },
				),
			],
		},
		{
			name: 'Электропроводка',
			lines: [
				flex(
					'скрытая разводка электропроводов (кабель ВВГнг-LS с медными жилами по ГОСТ) в гофрированной ПВХ трубе - кабель до розеток 3х2.5, кабель до точек освещения и выключателей 3х1.5, 1 точка на 4 м² внутренней площади дома',
					{ specifications: [4] },
				),
				flex(
					'щит электрический с автоматами защиты согласно распределению нагрузок',
					{ specifications: [4] },
				),
			],
		},
		{
			name: 'Вентиляция',
			lines: [
				'монтаж проходных элементов на кровлю из расчета 1 на с/у и 1 на кухонное помещение диаметром 125 мм, и 1 фановой трубы диаметром 110 мм, количество: 3 шт',
			],
		},
	],
});
const frameEngineeringCommunities: (
	context: ProjectFlowRenderContext,
) => ProjectFlowChapter = ({ project, flex }) => ({
	name: 'Инженерные коммуникации',
	paragraphs: [
		flex(
			{
				name: 'Водоснабжение',
				lines: [
					`монтаж полипропиленовых армированных труб (PPR) в доме с выводом в местах установки сантехнического оборудования (внешняя разводка) с кранами в соответствии с проектом, ${project.numberOfPexPoints} точек`,
					'электрический накопительный водонагреватель Thermex 100 л.',
				],
			},
			{ specifications: [3] },
		),
		flex(
			{
				name: 'Канализация',
				lines: [
					`водоотведение: монтаж ПВХ труб канализации 110 мм и 50 мм с выводом в местах установки сантехнического оборудования (разводка в зависимости от планировочных решений), ${project.numberOfDrainagePoints} точек`,
				],
			},
			{ specifications: [3] },
		),
		flex(
			{
				name: 'Отопление',
				lines: [
					'монтаж полипропиленовых армированных труб (PPR)',
					`радиаторы стальные панельные Rommer ${project.numberOfRadiators} шт`,
					'электрический отопительный котёл Stout со встроенным насосом, группой безопасности и расширительным баком в соответствии с теплотехническими характеристиками',
				],
			},
			{ specifications: [3] },
		),
		flex(
			{
				name: 'Электропроводка',
				lines: [
					'разводка электропроводов в гофрированной ПВХ трубе от точки ввода до точек подключения',
					'силовой кабель до розеток 3 х 2.5; кабель до точки освещения и выключателей 3х1.5',
					'расчет по схеме: 1 точка на 5 кв/м',
					'щит электрический с автоматами',
				],
			},
			{ specifications: [3] },
		),
		{
			name: 'Вентиляция',
			lines: [
				'монтаж проходных элементов на кровлю из расчета 1 на с/у и 1 на кухонное помещение диаметром 125 мм, и 1 фановой трубы диаметром 110 мм, количество: 3 шт',
			],
		},
	],
});

const aeratedConcreteProjectFlow: ProjectFlow = {
	id: 'aerated-concrete',
	material: Material.AeratedConcrete,
	name: 'Газобетон',
	specifications: {
		names: stoneNames,
		chapters: ({ project, flex }) => [
			slabFoundation({ project, flex }),
			stoneBox(
				{ project, flex },
				{
					externalWalls: 'газобетонный блок D500 толщиной 400 мм',
					internalWalls: 'газобетонный блок D500 толщиной 250 мм',
					partitions: 'газобетонный блок D500 толщиной 100 мм',
					material: Material.AeratedConcrete,
				},
			),
			stoneRoof({ project, flex }),
			stoneWindowsAndDoors({ project, flex }),
			stoneExteriorDecoration({ project, flex }),
			stoneInteriorDecoration({ project, flex }),
			stoneEngineeringCommunities({ project, flex }),
			{
				name: 'Сопровождение строительства',
				paragraphs: [
					'предварительный выезд инженера на строительную площадку',
					'доставка до 100 км от МКАД',
					'проживание строительной бригады',
					'осуществление независимого технадзора',
				],
			},
			stoneOptionals({ project, flex }),
		],
	},
};
const ceramicProjectFlow: ProjectFlow = {
	id: 'ceramic',
	material: Material.Ceramic,
	name: 'Керамика',
	specifications: {
		names: stoneNames,
		chapters: ({ project, flex }) => [
			slabFoundation({ project, flex }),
			stoneBox(
				{ project, flex },
				{
					externalWalls: 'керамические блоки Porotherm Thermo толщиной 380 мм',
					internalWalls: 'керамические блоки Porotherm толщиной 250 мм',
					partitions: 'керамические блоки Porotherm толщиной 120 мм',
					material: Material.Ceramic,
				},
			),
			stoneRoof({ project, flex }),
			stoneWindowsAndDoors({ project, flex }),
			stoneExteriorDecoration({ project, flex }),
			stoneInteriorDecoration({ project, flex }),
			stoneEngineeringCommunities({ project, flex }),
			{
				name: 'Сопровождение строительства',
				paragraphs: [
					'предварительный выезд инженера на строительную площадку',
					'доставка до 100 км от МКАД',
					'проживание строительной бригады',
					'осуществление независимого технадзора',
				],
			},
			stoneOptionals({ project, flex }),
		],
	},
};
const brickProjectFlow: ProjectFlow = {
	id: 'brick',
	material: Material.Brick,
	name: 'Кирпич',
	specifications: {
		names: stoneNames,
		chapters: ({ project, flex }) => [
			slabFoundation({ project, flex }),
			stoneBox(
				{ project, flex },
				{
					externalWalls: 'керамический щелевой кирпич толщиной 380 мм',
					internalWalls: 'керамический щелевой кирпич толщиной 250 мм',
					partitions: 'керамический щелевой кирпич толщиной 120 мм',
					material: Material.Brick,
				},
			),
			stoneRoof({ project, flex }),
			stoneWindowsAndDoors({ project, flex }),
			stoneExteriorDecoration({ project, flex }),
			stoneInteriorDecoration({ project, flex }),
			stoneEngineeringCommunities({ project, flex }),
			{
				name: 'Сопровождение строительства',
				paragraphs: [
					'предварительный выезд инженера на строительную площадку',
					'доставка до 100 км от МКАД',
					'проживание строительной бригады',
					'осуществление независимого технадзора',
				],
			},
			stoneOptionals({ project, flex }),
		],
	},
};

const stoneOptionals: (
	context: ProjectFlowRenderContext,
) => ProjectFlowChapter = ({ project, flex }) => ({
	name: 'Опционально*',
	paragraphs: [
		'Входные ступени: ОПЦИОНАЛЬНО*',
		'Устройство отмостки: ОПЦИОНАЛЬНО*',
		'Устройство дренажной системы: ОПЦИОНАЛЬНО*',
		'Отделка цокольной части: ОПЦИОНАЛЬНО*',
		'Ограждение террас (исполнение согласно проекту): ОПЦИОНАЛЬНО*',
		'Установка системы снегозадержания: ОПЦИОНАЛЬНО*',
		'Чердачная лестница: ОПЦИОНАЛЬНО*',
		'Мансардные окна: ОПЦИОНАЛЬНО*',
		'Ламинация окон: ОПЦИОНАЛЬНО*',
		'Декоративная раскладка на окна: ОПЦИОНАЛЬНО*',
		'Жалюзи для гаража: ОПЦИОНАЛЬНО*',
		flex('Ламинация ПВХ дверей: ОПЦИОНАЛЬНО*', {
			show: project.balconiesArea > 0 || project.terracesArea > 0,
		}),
		flex('Декоративная раскладка ПВХ двери: ОПЦИОНАЛЬНО*', {
			show: project.balconiesArea > 0 || project.terracesArea > 0,
		}),
		'Двери для гаража: ОПЦИОНАЛЬНО*',
		'Теплый пол: ОПЦИОНАЛЬНО*',
		'Электрический теплый пол: ОПЦИОНАЛЬНО*',
		'Вывоз строительного мусора (контейнеры предоставляет Заказчик): ОПЦИОНАЛЬНО*',
	],
});

const frameProjectFlow: ProjectFlow = {
	id: 'frame',
	material: Material.Frame,
	name: 'Каркас',
	specifications: {
		names: ['Стандарт', 'Оптимальная', 'Заходи и живи'],
		chapters: ({ project, flex }) => [
			{
				name: 'Фундамент',
				paragraphs: [
					{
						name: 'Железобетонные сваи',
						lines: [
							'железобетонные сваи сплошного квадратного сечения с ненапрягаемой продольной арматурой заводского изготовления, ГОСТ Р 19804-2012',
							'размер ЖБ сваи: 150х150х3000 мм',
							'глубина заложения сваи не менее 1500 мм',
							'оголовок сваи металлическая пластина 250x250 мм',
						],
					},
					{
						name: 'Гидроизоляция строения от фундамента',
						lines: ['двойная горизонтальная гидроизоляция: гидростеклоизол'],
					},
					{
						name: 'Закладные для ввода в дом инженерных коммуникаций (до 10 погонных метров)',
						lines: [
							'закладные для ввода в дом электричества труба ПНД 50мм',
							'закладные для ввода в дом водоснабжения труба ПНД 50мм',
							'закладные для вывода из дома канализации труба ПНД 110мм',
						],
					},
				],
			},
			frameBox({ project, flex }),
			frameRoof({ project, flex }),
			frameWindowsAndDoors({ project, flex }),
			{
				name: 'Наружная отделка',
				paragraphs: [
					{
						name: 'Вертикальные направляющие для вентилирования фасада снаружи',
						lines: ['строганый брус 20х40 / 40х40 мм камерной сушки'],
					},
					{
						name: 'Стены',
						lines: [
							flex(
								'обшивка стен: ориентированно-стружечная плита OSB-3, толщиной 9 мм',
								{
									specifications: [1],
								},
							),
							flex(
								'обшивка стен: сухая обшивочная доска «имитация бруса» кат АВ толщиной 16 мм, стыковка вразбежку, крепление финишными гвоздями в лицевую часть доски',
								{
									specifications: [2],
								},
							),
							flex(
								'обшивка стен: скандинавская доска заводской покраски с поднятым ворсом UYV 21 х 190 мм, длина до 6000 мм, сорт АВ, стыковка вразбежку, крепление в пласть (в лицевую сторону)',
								{
									specifications: [3],
								},
							),
							flex('наружные углы: строганная доска камерной сушки 20х90 мм', {
								specifications: [2],
							}),
							flex(
								'наружные углы: скандинавская доска заводской покраски камерной сушки',
								{
									specifications: [3],
								},
							),
							flex(
								'внутренние углы, оконные и дверные проемы, откосы на окна и двери: строганная доска камерной сушки 20х90 мм',
								{
									specifications: [2],
								},
							),
							flex(
								'внутренние углы, оконные и дверные проемы, откосы на окна и двери: скандинавская доска заводской покраски камерной сушки',
								{
									specifications: [3],
								},
							),
						],
					},
				],
			},
			{
				name: 'Внутренняя отделка',
				paragraphs: [
					{
						name: 'Стены',
						lines: [
							flex('ориентированно-стружечная плита ОСВ-3, толщиной 9 мм', {
								specifications: [1],
							}),
							flex(
								'обшивка стен: сухая обшивочная доска «имитация бруса» кат АВ толщиной 16 мм, стыковка вразбежку, крепление саморез в лицевую часть доски',
								{
									specifications: [2, 3],
								},
							),
							flex('наружные углы: уголок наружный деревянный 50 мм', {
								specifications: [2, 3],
							}),
							flex('внутренние углы: уголок внутренний деревянный 25 мм', {
								specifications: [2, 3],
							}),
							flex(
								'оконные и дверные проемы: уголок наружный деревянный 50 мм',
								{
									specifications: [2, 3],
								},
							),
						],
					},
					{
						name: 'Стены санузлов и технических помещений (котельная)',
						lines: [
							'ГВЛВ (гипсоволокнистый лист влагостойкий) 10 мм',
							'отделка оконных и дверных откосов: в соответствии с отделочным материалом стен помещения',
						],
					},
					{
						name: 'Полы',
						lines: [
							flex(
								'напольное покрытие: фанера ФК толщиной 15 мм, листы 1525х1525 мм, сорт IV/IV',
								{
									specifications: [1, 2],
								},
							),
							flex(
								'ламинат 32 класс, цвет в соответствии с проектом по покрытию фанеры ФК толщиной 15 мм, листы 1525х1525 мм, сорт IV/IV',
								{
									specifications: [3],
								},
							),
						],
					},
					{
						name: 'Полы санузлов и технических помещений (котельная)',
						lines: [
							flex('напольное покрытие: лист ГВЛВ 10+10 мм', {
								specifications: [1, 2],
							}),
							flex(
								'напольное покрытие: влагостойкая кварц виниловая плитка по ГВЛВ 10+10 мм',
								{
									specifications: [3],
								},
							),
						],
					},
					{
						name: 'Потолки',
						lines: [
							flex('ориентированно-стружечная плита OSB-3, толщиной 9 мм', {
								specifications: [1],
							}),
							flex(
								'евровагонка 12.5 мм сорт АB, крепление в пласть (лицевую часть), стыковка вразбежку, потолочный плинтус 25 мм',
								{
									specifications: [2, 3],
								},
							),
						],
					},
					{
						name: 'Потолки санузлов и технических помещений (котельная)',
						lines: ['гипсокартонный влагостойкий лист ГКЛВ 10 мм'],
					},
					flex(
						{
							name: 'Террасы',
							lines: [
								'полы: строганная доска 90х40 мм с вентзазором 10 мм',
								'стойки: сборные из строганной доски 90х50 мм',
								'ограждения: строганная доска 90х40 мм, 90х20 мм',
							],
						},
						{
							show: project.terracesArea > 0,
						},
					),
					flex(
						{
							name: 'Крылечки',
							lines: [
								'полы: строганная доска 90х40 мм с вентзазором 10 мм',
								'стойки: сборные из строганной доски 90х50 мм',
							],
						},
						{
							show: project.porchesArea > 0,
						},
					),
					flex(
						{
							name: 'Балконы',
							lines: [
								'полы: строганная доска 90х40 мм с вентзазором 10 мм',
								'стойки: сборные из строганной доски 90х40 мм, 90х20 мм',
							],
						},
						{
							show: project.balconiesArea > 0,
						},
					),
				],
			},
			frameEngineeringCommunities({ project, flex }),
			{
				name: 'Сопровождение строительства',
				paragraphs: [
					'разработка индивидуального проекта',
					'предварительный выезд инженера на строительную площадку',
					'доставка до 100 км от МКАД',
					'проживание  строительной бригады',
					'осуществление независимого технадзора',
				],
			},
			{
				name: 'Не входит в комплектацию: ',
				paragraphs: [
					'утепление фундамента: не входит',
					'отделка цокольной части: не входит',
					'ограждение террас (исполнение согласно проекту): не входит',
					'установка системы снегозадержания: не входит',
					'чердачная лестница: не входит',
					'мансардные окна: не входит',
					'ламинация окон: не входит',
					'декоративная раскладка на окна: не входит',
					'жалюзи для гаража: не входит',
					flex('ламинация ПВХ дверей: не входит', {
						show: project.balconiesArea > 0 || project.terracesArea > 0,
					}),
					flex('декоративная раскладка ПВХ двери: не входит', {
						show: project.balconiesArea > 0 || project.terracesArea > 0,
					}),
					'двери для гаража: не входит',
					'теплый пол: не входит',
					'электрический теплый пол: не входит',
					'покраска стен, полов: не входит',
					flex('покраска террасы: не входит', {
						show: project.terracesArea > 0,
					}),
					flex('покраска крылечек: не входит', {
						show: project.porchesArea > 0,
					}),
					flex('покраска балконов: не входит', {
						show: project.balconiesArea > 0,
					}),
					'вывоз строительного мусора: не входит',
				],
			},
		],
	},
};

export function getFlow(material: Material): ProjectFlow {
	switch (material) {
		case Material.AeratedConcrete:
			return aeratedConcreteProjectFlow;
		case Material.Ceramic:
			return ceramicProjectFlow;
		case Material.Frame:
			return frameProjectFlow;
		case Material.Monolithic:
			return {
				id: 'monolithic',
				material: Material.Monolithic,
				name: 'Монолит',
				specifications: {
					names: ['Стандарт', 'Премиум', 'White-Box'],
					chapters: () => [],
				},
			};
	}
	return brickProjectFlow;
}
