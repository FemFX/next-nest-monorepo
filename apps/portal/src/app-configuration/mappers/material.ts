import { getOptions } from './_options';

export enum Material {
	AeratedConcrete = 'AeratedConcrete',
	Frame = 'Frame',
	Brick = 'Brick',
	Ceramic = 'Ceramic',
	Monolithic = 'Monolithic',
}

export const materialMapper: Record<Material, string> = {
	[Material.AeratedConcrete]: 'Газобетон',
	[Material.Frame]: 'Каркас',
	[Material.Brick]: 'Кирпич',
	[Material.Ceramic]: 'Керамика',
	[Material.Monolithic]: 'Монолит',
};
export const materialToIdMapper: Record<Material, string> = {
	[Material.AeratedConcrete]: 'aerated-concrete',
	[Material.Frame]: 'frame',
	[Material.Brick]: 'brick',
	[Material.Ceramic]: 'ceramic',
	[Material.Monolithic]: 'monolithic',
};

export const materialOptions = getOptions(
	Object.values(Material),
	materialMapper,
);
