import { getOptions } from './_options';

export enum Storey {
	One = 0,
	Two = 1,
	Mansard = 2,
}

export const storeyMapper: Record<Storey, string> = {
	[Storey.One]: 'Одноэтажный',
	[Storey.Two]: 'Двухэтажный',
	[Storey.Mansard]: 'С мансардой',
};

export const storeyOptions = getOptions(
	Object.values(Storey) as unknown as Storey[],
	storeyMapper,
);
