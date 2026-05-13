import { getPrices } from '@/app-configuration/data/prices';
import { Material } from '@/app-configuration/mappers/material';
import { Storey } from '@/app-configuration/mappers/storey';

export enum SurchargeStrategy {
	Fixed = 'Fixed',
	Percent = 'Percent',
}

export function calculateHousePrice({
	_package = 1,
	_material = Material.AeratedConcrete,
	_area = 0,
	_balconyArea = 0,
	_terraceArea = 0,
	_oneStoreyElementsArea = 0,
	_storey = Storey.One,
	_hasComplexRoof = false,
	_complexWallsArea = 0,
	_surchargeStrategy = SurchargeStrategy.Fixed,
	_surcharge = 0,
}: {
	_package?: number;
	_material: Material;
	_area?: number;
	_balconyArea?: number;
	_terraceArea?: number;
	_oneStoreyElementsArea?: number;
	_storey?: Storey;
	_hasComplexRoof?: boolean;
	_complexWallsArea?: number;
	_surchargeStrategy?: SurchargeStrategy;
	_surcharge?: number;
}): { base: number; terrace: number; balcony: number } {
	const { balconyPrices, terracePrices, coefficients, prices, areas } =
		getPrices(_material);

	const a = _area;

	let sk = 1;
	let rk = 1;

	if (_storey === Storey.One) {
		sk = coefficients.oneStoryHouse;
	}
	if (_storey === Storey.Two) {
		sk = coefficients.twoStoryHouse;
	}

	if (_hasComplexRoof) {
		rk = coefficients.complexRoof;
	}

	const k = sk * rk;

	let ppm = 0;

	const _a = _area - _balconyArea - _terraceArea;

	if (_a < areas[0]) {
		// check min
		ppm = prices[0][_package - 1];
	} else if (_a >= areas[areas.length - 1]) {
		// check max
		ppm = prices[prices.length - 1][_package - 1];
	} else {
		// check middle
		for (let i = 1; i < areas.length; i++) {
			if (_a < areas[i]) {
				const p0 = prices[i - 1][_package - 1];
				const p1 = prices[i][_package - 1];
				const a0 = areas[i - 1];
				const a1 = areas[i];

				ppm = p0 - ((_a - a0) * (p0 - p1)) / (a1 - a0);
				break;
			}
		}
	}

	const m =
		_area -
		_balconyArea -
		_terraceArea +
		_complexWallsArea * (coefficients.complexWalls - 1) +
		_oneStoreyElementsArea * (coefficients.oneStoryHouse - 1);

	const terracePrice = terracePrices[_package - 1];
	const balconyPrice = balconyPrices[_package - 1];

	let base = ppm * m * k;

	if (_material === Material.Frame) {
		if (_package === 3 && _storey !== Storey.One) {
			base += 100000;
		}
	}

	// Бытовка
	if (_material === Material.Frame) {
		if (_package === 3) {
			if (_area < 120) {
				base += 40000 + 24000;
			} else if (_area < 180) {
				base += 50000 + 30000;
			} else {
				base += 60000 + 36000;
			}
		} else if (_area < 120) {
			base += 40000 + 18000;
		} else if (_area < 180) {
			base += 47000 + 24000;
		} else {
			base += 54000 + 30000;
		}
	} else if (_package === 3) {
		if (_area < 120) {
			base += 57000 + 36000;
		} else if (_area < 180) {
			base += 80000 + 52000;
		} else {
			base += 100000 + 68000;
		}
	} else if (_area < 120) {
		base += 40000 + 24000;
	} else if (_area < 180) {
		base += 57000 + 36000;
	} else {
		base += 80000 + 52000;
	}

	// if (_material === Material.Frame && _package === 3) {
	//   if (_area < 100) {
	//     base += 700000;
	//   } else if (_area < 150) {
	//     base += 800000;
	//   } else if (_area < 250) {
	//     base += 1100000;
	//   } else {
	//     base += 1550000;
	//   }
	//   if (_storey !== Storey.One) {
	//     base += 120000;
	//   }
	// }

	const price = {
		base,
		terrace: _terraceArea * terracePrice * k,
		balcony: _balconyArea * balconyPrice * k,
	};

	if (_surchargeStrategy === SurchargeStrategy.Percent) {
		return {
			base: round(price.base * (_surcharge / 100 + 1)),
			terrace: round(price.terrace * (_surcharge / 100 + 1)),
			balcony: round(price.balcony * (_surcharge / 100 + 1)),
		};
	}

	return {
		base: round(price.base + _surcharge),
		terrace: round(price.terrace),
		balcony: round(price.balcony),
	};
}

function round(value: number): number {
	return Math.round(value / 1000) * 1000;
}
