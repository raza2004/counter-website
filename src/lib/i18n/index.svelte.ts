import en, { type Dict } from './en';
import sv from './sv';
import de from './de';
import fr from './fr';
import es from './es';
import it from './it';
import nl from './nl';
import pt from './pt';
import pl from './pl';
import tr from './tr';
import ar from './ar';
import hi from './hi';
import ur from './ur';

export type { Dict };

export const LANGS = {
	en: { name: 'English', locale: 'en-US', dir: 'ltr', dict: en },
	sv: { name: 'Svenska', locale: 'sv-SE', dir: 'ltr', dict: sv },
	de: { name: 'Deutsch', locale: 'de-DE', dir: 'ltr', dict: de },
	fr: { name: 'Français', locale: 'fr-FR', dir: 'ltr', dict: fr },
	es: { name: 'Español', locale: 'es-ES', dir: 'ltr', dict: es },
	it: { name: 'Italiano', locale: 'it-IT', dir: 'ltr', dict: it },
	nl: { name: 'Nederlands', locale: 'nl-NL', dir: 'ltr', dict: nl },
	pt: { name: 'Português', locale: 'pt-BR', dir: 'ltr', dict: pt },
	pl: { name: 'Polski', locale: 'pl-PL', dir: 'ltr', dict: pl },
	tr: { name: 'Türkçe', locale: 'tr-TR', dir: 'ltr', dict: tr },
	ar: { name: 'العربية', locale: 'ar-u-nu-latn', dir: 'rtl', dict: ar },
	hi: { name: 'हिन्दी', locale: 'hi-IN', dir: 'ltr', dict: hi },
	ur: { name: 'اردو', locale: 'ur-PK', dir: 'rtl', dict: ur }
} as const satisfies Record<string, { name: string; locale: string; dir: 'ltr' | 'rtl'; dict: Dict }>;

export type Lang = keyof typeof LANGS;
export const isLang = (x: unknown): x is Lang => typeof x === 'string' && x in LANGS;

/** Which language the page shows, and which one the visitor's location suggested. */
export const i18n = $state({ lang: 'en' as Lang, detected: 'en' as Lang });

/** The current dictionary. Reading it inside markup or $derived re-renders on a language change. */
export const t = (): Dict => LANGS[i18n.lang].dict;
export const locale = () => LANGS[i18n.lang].locale;
export const isRtl = () => LANGS[i18n.lang].dir === 'rtl';

/**
 * On right-to-left pages, isolates every number with its sign and units (−17%, $5.81, 1.99) so the
 * bidi algorithm can't split them ("%17-"). Left-to-right pages get the text back untouched.
 */
export const num = (s: string) => (isRtl() ? s.replace(/[−+-]?[$%]?\d[\d.,]*%?/g, (m) => `\u2066${m}\u2069`) : s);
export const aisleName = (slug: string) => t().aisleNames[slug] ?? en.aisleNames[slug] ?? slug;

/** Scripts whose letters join or stack: animate them word by word, never letter by letter. */
export const joinedScript = () => i18n.lang === 'ar' || i18n.lang === 'ur' || i18n.lang === 'hi';

// ---------------------------------------------------------------------------------------
// Location: the device's time zone names a city, which tells us the country. No network,
// nothing about the visitor leaves the browser. Countries with several languages list them;
// the browser's own language picks among those, otherwise the first one wins.
// ---------------------------------------------------------------------------------------
const ZONES: [Lang[], string[]][] = [
	[['sv'], ['Europe/Stockholm']],
	[['de'], ['Europe/Berlin', 'Europe/Busingen', 'Europe/Vienna', 'Europe/Vaduz']],
	[['de', 'fr', 'it'], ['Europe/Zurich']],
	[['nl', 'fr', 'de'], ['Europe/Brussels']],
	[['fr', 'de'], ['Europe/Luxembourg']],
	[['fr'], ['Europe/Paris', 'Europe/Monaco', 'Africa/Dakar', 'Africa/Abidjan', 'Africa/Douala', 'Africa/Kinshasa', 'Indian/Reunion', 'America/Martinique', 'America/Guadeloupe', 'Pacific/Tahiti']],
	[['en', 'fr'], ['America/Toronto', 'America/Montreal']],
	[['es'], ['Europe/Madrid', 'Atlantic/Canary', 'Africa/Ceuta', 'America/Mexico_City', 'America/Monterrey', 'America/Merida', 'America/Cancun', 'America/Chihuahua', 'America/Hermosillo', 'America/Mazatlan', 'America/Tijuana', 'America/Bogota', 'America/Lima', 'America/Santiago', 'America/Punta_Arenas', 'America/Caracas', 'America/Guayaquil', 'America/Montevideo', 'America/Asuncion', 'America/La_Paz', 'America/Guatemala', 'America/Costa_Rica', 'America/Panama', 'America/Havana', 'America/Santo_Domingo', 'America/El_Salvador', 'America/Tegucigalpa', 'America/Managua', 'America/Puerto_Rico', 'Africa/Malabo', 'Pacific/Galapagos']],
	[['it'], ['Europe/Rome', 'Europe/San_Marino', 'Europe/Vatican']],
	[['nl'], ['Europe/Amsterdam', 'America/Paramaribo', 'America/Curacao', 'America/Aruba']],
	[['pt'], ['Europe/Lisbon', 'Atlantic/Azores', 'Atlantic/Madeira', 'America/Sao_Paulo', 'America/Fortaleza', 'America/Recife', 'America/Bahia', 'America/Belem', 'America/Manaus', 'America/Cuiaba', 'America/Porto_Velho', 'America/Boa_Vista', 'America/Rio_Branco', 'America/Campo_Grande', 'America/Araguaina', 'America/Maceio', 'America/Noronha', 'America/Santarem', 'America/Eirunepe', 'Africa/Luanda', 'Africa/Maputo', 'Atlantic/Cape_Verde', 'Africa/Bissau', 'Africa/Sao_Tome', 'Asia/Dili']],
	[['pl'], ['Europe/Warsaw']],
	[['tr'], ['Europe/Istanbul', 'Asia/Istanbul']],
	[['ar'], ['Asia/Riyadh', 'Asia/Dubai', 'Asia/Qatar', 'Asia/Kuwait', 'Asia/Bahrain', 'Asia/Muscat', 'Asia/Baghdad', 'Asia/Amman', 'Asia/Beirut', 'Asia/Damascus', 'Asia/Aden', 'Asia/Gaza', 'Asia/Hebron', 'Africa/Cairo', 'Africa/Tripoli', 'Africa/Khartoum', 'Africa/Nouakchott', 'Africa/Djibouti', 'Indian/Comoro']],
	[['ar', 'fr'], ['Africa/Algiers', 'Africa/Tunis', 'Africa/Casablanca', 'Africa/El_Aaiun']],
	[['hi', 'en'], ['Asia/Kolkata', 'Asia/Calcutta']],
	[['ur', 'en'], ['Asia/Karachi']]
];

const ZONE_LANGS = new Map<string, Lang[]>();
for (const [langs, zones] of ZONES) for (const z of zones) ZONE_LANGS.set(z, langs);

const STORAGE_KEY = 'counter-lang';

function browserLangs(): string[] {
	return (navigator.languages?.length ? navigator.languages : [navigator.language]).map((l) => l.toLowerCase().split('-')[0]);
}

/** The language the visitor's location suggests. */
export function detectFromLocation(): Lang {
	let zone = '';
	try {
		zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
	} catch {
		/* very old browsers: fall through to the browser language */
	}
	const prefs = browserLangs();
	const candidates = ZONE_LANGS.get(zone);
	if (candidates) return candidates.find((c) => prefs.includes(c)) ?? candidates[0];
	// Unknown zone (e.g. UTC on a privacy-hardened browser): the browser's language is our best hint.
	return (prefs.find((p) => isLang(p)) as Lang | undefined) ?? 'en';
}

/** A choice the visitor made with the language button outranks the location guess. */
export function savedChoice(): Lang | null {
	try {
		const v = localStorage.getItem(STORAGE_KEY);
		return isLang(v) ? v : null;
	} catch {
		return null;
	}
}

export function rememberChoice(lang: Lang) {
	try {
		localStorage.setItem(STORAGE_KEY, lang);
	} catch {
		/* private mode: the choice lasts for this visit only */
	}
}

/** Applies a language to the document: text direction, lang attribute (for fonts, screen readers). */
export function applyLang(lang: Lang) {
	i18n.lang = lang;
	document.documentElement.lang = lang;
	document.documentElement.dir = LANGS[lang].dir;
}

/**
 * The layout plays a curtain while the page re-renders in the new language; the language
 * button calls this to ask for a switch.
 */
let switcher: ((lang: Lang) => void) | null = null;
export const setSwitcher = (fn: (lang: Lang) => void) => (switcher = fn);
export function switchLang(lang: Lang) {
	rememberChoice(lang);
	if (lang === i18n.lang) return;
	if (switcher) switcher(lang);
	else applyLang(lang);
}
