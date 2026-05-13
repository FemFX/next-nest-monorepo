export enum Gender {
	Ambiguous = 'Ambiguous',
	Male = 'Male',
	Female = 'Female',
}

export enum Case {
	Nominative = 'nominative',
	Genitive = 'genitive',
	Dative = 'dative',
	Accusative = 'accusative',
	Instrumental = 'instrumental',
	Prepositional = 'prepositional',
}

interface Rule {
	gender: Gender;
	test: string[];
	mods: string[];
	tags?: string[];
}

const rules: {
	lastName: {
		exceptions: Rule[];
		suffixes: Rule[];
	};
	firstName: {
		exceptions: Rule[];
		suffixes: Rule[];
	};
	middleName: {
		suffixes: Rule[];
	};
} = {
	lastName: {
		exceptions: [
			{
				gender: Gender.Ambiguous,
				test: [
					'бонч',
					'абдул',
					'белиц',
					'гасан',
					'дюссар',
					'дюмон',
					'книппер',
					'корвин',
					'ван',
					'шолом',
					'тер',
					'призван',
					'мелик',
					'вар',
					'фон',
				],
				mods: ['.', '.', '.', '.', '.'],
				tags: ['first_word'],
			},
			{
				gender: Gender.Ambiguous,
				test: [
					'дюма',
					'тома',
					'дега',
					'люка',
					'ферма',
					'гамарра',
					'петипа',
					'шандра',
					'скаля',
					'каруана',
				],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Ambiguous,
				test: [
					'гусь',
					'ремень',
					'камень',
					'онук',
					'богода',
					'нечипас',
					'долгопалец',
					'маненок',
					'рева',
					'кива',
				],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['вий', 'сой', 'цой', 'хой'],
				mods: ['-я', '-ю', '-я', '-ем', '-е'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['я'],
				mods: ['.', '.', '.', '.', '.'],
			},
		],
		suffixes: [
			{
				gender: Gender.Female,
				test: [
					'б',
					'в',
					'г',
					'д',
					'ж',
					'з',
					'й',
					'к',
					'л',
					'м',
					'н',
					'п',
					'р',
					'с',
					'т',
					'ф',
					'х',
					'ц',
					'ч',
					'ш',
					'щ',
					'ъ',
					'ь',
				],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['гава', 'орота'],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Female,
				test: ['ска', 'цка'],
				mods: ['-ой', '-ой', '-ую', '-ой', '-ой'],
			},
			{
				gender: Gender.Female,
				test: ['цкая', 'ская', 'ная', 'ая'],
				mods: ['--ой', '--ой', '--ую', '--ой', '--ой'],
			},
			{
				gender: Gender.Female,
				test: ['яя'],
				mods: ['--ей', '--ей', '--юю', '--ей', '--ей'],
			},
			{
				gender: Gender.Female,
				test: ['на'],
				mods: ['-ой', '-ой', '-у', '-ой', '-ой'],
			},
			{
				gender: Gender.Male,
				test: ['иной'],
				mods: ['-я', '-ю', '-я', '-ем', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['уй'],
				mods: ['-я', '-ю', '-я', '-ем', '-е'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['ца'],
				mods: ['-ы', '-е', '-у', '-ей', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['рих'],
				mods: ['а', 'у', 'а', 'ом', 'е'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['ия'],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['иа', 'аа', 'оа', 'уа', 'ыа', 'еа', 'юа', 'эа'],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Male,
				test: ['их', 'ых'],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['о', 'е', 'э', 'и', 'ы', 'у', 'ю'],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Female,
				test: ['ова', 'ева'],
				mods: ['-ой', '-ой', '-у', '-ой', '-ой'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['га', 'ка', 'ха', 'ча', 'ща', 'жа', 'ша'],
				mods: ['-и', '-е', '-у', '-ой', '-е'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['а'],
				mods: ['-ы', '-е', '-у', '-ой', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['ь'],
				mods: ['-я', '-ю', '-я', '-ем', '-е'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['ия'],
				mods: ['-и', '-и', '-ю', '-ей', '-и'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['я'],
				mods: ['-и', '-е', '-ю', '-ей', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['ей'],
				mods: ['-я', '-ю', '-я', '-ем', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['ян', 'ан', 'йн'],
				mods: ['а', 'у', 'а', 'ом', 'е'],
			},
			{
				gender: Gender.Male,
				test: ['ынец', 'обец'],
				mods: ['--ца', '--цу', '--ца', '--цем', '--це'],
			},
			{
				gender: Gender.Male,
				test: ['онец', 'овец'],
				mods: ['--ца', '--цу', '--ца', '--цом', '--це'],
			},
			{
				gender: Gender.Male,
				test: ['ай'],
				mods: ['-я', '-ю', '-я', '-ем', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['кой'],
				mods: ['-го', '-му', '-го', '--им', '-м'],
			},
			{
				gender: Gender.Male,
				test: ['гой'],
				mods: ['-го', '-му', '-го', '--им', '-м'],
			},
			{
				gender: Gender.Male,
				test: ['ой'],
				mods: ['-го', '-му', '-го', '--ым', '-м'],
			},
			{
				gender: Gender.Male,
				test: ['ах', 'ив'],
				mods: ['а', 'у', 'а', 'ом', 'е'],
			},
			{
				gender: Gender.Male,
				test: ['ший', 'щий', 'жий', 'ний'],
				mods: ['--его', '--ему', '--его', '-м', '--ем'],
			},
			{
				gender: Gender.Male,
				test: ['ый'],
				mods: ['--ого', '--ому', '--ого', '-м', '--ом'],
			},
			{
				gender: Gender.Male,
				test: ['кий'],
				mods: ['--ого', '--ому', '--ого', '-м', '--ом'],
			},
			{
				gender: Gender.Male,
				test: ['ий'],
				mods: ['-я', '-ю', '-я', '-ем', '-и'],
			},
			{
				gender: Gender.Male,
				test: ['ок'],
				mods: ['--ка', '--ку', '--ка', '--ком', '--ке'],
			},
			{
				gender: Gender.Male,
				test: ['ец'],
				mods: ['--ца', '--цу', '--ца', '--цом', '--це'],
			},
			{
				gender: Gender.Male,
				test: ['ц', 'ч', 'ш', 'щ'],
				mods: ['а', 'у', 'а', 'ем', 'е'],
			},
			{
				gender: Gender.Male,
				test: ['ен', 'нн', 'он', 'ун'],
				mods: ['а', 'у', 'а', 'ом', 'е'],
			},
			{
				gender: Gender.Male,
				test: ['в', 'н'],
				mods: ['а', 'у', 'а', 'ым', 'е'],
			},
			{
				gender: Gender.Male,
				test: [
					'б',
					'г',
					'д',
					'ж',
					'з',
					'к',
					'л',
					'м',
					'п',
					'р',
					'с',
					'т',
					'ф',
					'х',
				],
				mods: ['а', 'у', 'а', 'ом', 'е'],
			},
		],
	},
	firstName: {
		exceptions: [
			{
				gender: Gender.Male,
				test: ['лев'],
				mods: ['--ьва', '--ьву', '--ьва', '--ьвом', '--ьве'],
			},
			{
				gender: Gender.Male,
				test: ['пётр'],
				mods: ['---етра', '---етру', '---етра', '---етром', '---етре'],
			},
			{
				gender: Gender.Male,
				test: ['павел'],
				mods: ['--ла', '--лу', '--ла', '--лом', '--ле'],
			},
			{
				gender: Gender.Male,
				test: ['яша'],
				mods: ['-и', '-е', '-у', '-ей', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['шота'],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Female,
				test: ['рашель', 'нинель', 'николь', 'габриэль', 'даниэль'],
				mods: ['.', '.', '.', '.', '.'],
			},
		],
		suffixes: [
			{
				gender: Gender.Ambiguous,
				test: ['е', 'ё', 'и', 'о', 'у', 'ы', 'э', 'ю'],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Female,
				test: [
					'б',
					'в',
					'г',
					'д',
					'ж',
					'з',
					'й',
					'к',
					'л',
					'м',
					'н',
					'п',
					'р',
					'с',
					'т',
					'ф',
					'х',
					'ц',
					'ч',
					'ш',
					'щ',
					'ъ',
				],
				mods: ['.', '.', '.', '.', '.'],
			},
			{
				gender: Gender.Female,
				test: ['ь'],
				mods: ['-и', '-и', '.', 'ю', '-и'],
			},
			{
				gender: Gender.Male,
				test: ['ь'],
				mods: ['-я', '-ю', '-я', '-ем', '-е'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['га', 'ка', 'ха', 'ча', 'ща', 'жа'],
				mods: ['-и', '-е', '-у', '-ой', '-е'],
			},
			{
				gender: Gender.Female,
				test: ['ша'],
				mods: ['-и', '-е', '-у', '-ей', '-е'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['а'],
				mods: ['-ы', '-е', '-у', '-ой', '-е'],
			},
			{
				gender: Gender.Female,
				test: ['ия'],
				mods: ['-и', '-и', '-ю', '-ей', '-и'],
			},
			{
				gender: Gender.Female,
				test: ['а'],
				mods: ['-ы', '-е', '-у', '-ой', '-е'],
			},
			{
				gender: Gender.Female,
				test: ['я'],
				mods: ['-и', '-е', '-ю', '-ей', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['ия'],
				mods: ['-и', '-и', '-ю', '-ей', '-и'],
			},
			{
				gender: Gender.Male,
				test: ['я'],
				mods: ['-и', '-е', '-ю', '-ей', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['ей'],
				mods: ['-я', '-ю', '-я', '-ем', '-е'],
			},
			{
				gender: Gender.Male,
				test: ['ий'],
				mods: ['-я', '-ю', '-я', '-ем', '-и'],
			},
			{
				gender: Gender.Male,
				test: ['й'],
				mods: ['-я', '-ю', '-я', '-ем', '-е'],
			},
			{
				gender: Gender.Male,
				test: [
					'б',
					'в',
					'г',
					'д',
					'ж',
					'з',
					'к',
					'л',
					'м',
					'н',
					'п',
					'р',
					'с',
					'т',
					'ф',
					'х',
					'ц',
					'ч',
				],
				mods: ['а', 'у', 'а', 'ом', 'е'],
			},
			{
				gender: Gender.Ambiguous,
				test: ['ния', 'рия', 'вия'],
				mods: ['-и', '-и', '-ю', '-ем', '-ем'],
			},
		],
	},
	middleName: {
		suffixes: [
			{
				gender: Gender.Male,
				test: ['ич'],
				mods: ['а', 'у', 'а', 'ем', 'е'],
			},
			{
				gender: Gender.Female,
				test: ['на'],
				mods: ['-ы', '-е', '-у', '-ой', '-е'],
			},
		],
	},
};

const preDefine = {
	genders: ['Male', 'Female', 'Ambiguous'],
	nameTypes: ['first', 'middle', 'last'] as const,
	cases: Object.values(Case),
};

function contains(arr: string[], x: string): boolean {
	return arr.includes(x);
}

interface Person {
	gender?: Gender;
	firstName?: string;
	middleName?: string;
	lastName?: string;
}

interface NameJsResult {
	gender: Gender;
	firstName?: string;
	middleName?: string;
	lastName?: string;
}

export class NameJs {
	person: NameJsResult = { gender: Gender.Ambiguous };

	constructor(person: {
		gender?: 'Male' | 'Female' | 'Ambiguous';
		firstName?: string;
		middleName?: string;
		lastName?: string;
	}) {
		if (person.gender != null) {
			if (!preDefine.genders.includes(person.gender)) {
				throw new Error(`Invalid gender: ${person.gender}`);
			}
			this.person = person as NameJsResult;
		} else if (person.middleName != null) {
			this.person = {
				...person,
				gender: detectGender(person.middleName),
			};
		} else {
			this.person = {
				...person,
				gender: Gender.Ambiguous,
			};
		}
	}

	private processName(
		nameType: 'firstName' | 'lastName' | 'middleName',
		gCase: Case,
	) {
		if (!preDefine.cases.includes(gCase)) {
			throw new Error(`Invalid case: ${gCase}`);
		}

		return inflect(this.person.gender, this.person[nameType], gCase, nameType);
	}

	fullName(gCase: Case) {
		return `${this.lastName(gCase)} ${this.firstName(gCase)} ${this.middleName(gCase)}`;
	}
	lastName(gCase: Case) {
		return this.processName('lastName', gCase);
	}
	firstName(gCase: Case) {
		return this.processName('firstName', gCase);
	}
	middleName(gCase: Case) {
		return this.processName('middleName', gCase);
	}
}

function detectGender(middle: string): Gender {
	const ending = middle.toLowerCase().substring(middle.length - 2);
	if (ending === 'ич') return Gender.Male;
	if (ending === 'на') return Gender.Female;
	return Gender.Ambiguous;
}

function inflect(
	gender: Gender,
	name: string | undefined,
	gCase: Case,
	nameType: 'lastName' | 'firstName' | 'middleName',
): string {
	const mimeTypeRules = rules[nameType];
	const parts = name?.split('-');
	const result: string[] = [];

	if (parts) {
		for (let i = 0; i < parts.length; i++) {
			const part = parts[i];
			const firstWord = i === 0 && parts.length > 1;
			const rule = findRuleGlobal(gender, part, mimeTypeRules, {
				first_word: firstWord,
			});
			if (rule) result.push(applyRule(part, gCase, rule));
			else result.push(part);
		}
	}

	return result.join('-');
}

function findRuleGlobal(
	gender: Gender,
	name: string,
	nameTypeRuleSets: { exceptions?: Rule[]; suffixes: Rule[] },
	features: object = {},
) {
	const tags: string[] = [];

	for (const key in features) {
		if (Object.prototype.hasOwnProperty.call(features, key)) tags.push(key);
	}

	if (nameTypeRuleSets.exceptions) {
		const rule = findRuleLocal(
			gender,
			name,
			nameTypeRuleSets.exceptions,
			true,
			tags,
		);
		if (rule) return rule;
	}

	return findRuleLocal(gender, name, nameTypeRuleSets.suffixes, false, tags);
}

function findRuleLocal(
	gender: Gender,
	name: string,
	ruleset: Rule[],
	matchWholeWord: boolean,
	tags: string[],
) {
	for (const rule of ruleset) {
		if (rule.tags) {
			const commonTags: string[] = [];
			for (const tag of rule.tags) {
				if (!contains(tags, tag)) commonTags.push(tag);
			}
			if (!commonTags.length) continue;
		}
		if (rule.gender !== Gender.Ambiguous && gender !== rule.gender) continue;

		for (const sample of rule.test) {
			const test = (
				matchWholeWord ? name : name.substring(name.length - sample.length)
			).toLowerCase();
			if (test === sample) return rule;
		}
	}
	return false;
}

function applyRule(name: string, gCase: Case, rule: Rule): string {
	let result = name;
	let mod = '';
	if (gCase === Case.Nominative) mod = '.';
	else {
		for (let i = 0; i < preDefine.cases.length; i++) {
			if (gCase === preDefine.cases[i]) {
				mod = rule.mods[i - 1];
				break;
			}
		}
	}

	for (const chr of mod) {
		switch (chr) {
			case '.':
				break;
			case '-':
				result = result.substring(0, result.length - 1);
				break;
			default:
				result += chr;
		}
	}
	return name;
}
