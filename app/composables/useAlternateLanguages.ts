import { DEFAULT_LOCALE } from '~/lib/i18n/config';
import { addLocaleToPath } from '~/lib/i18n/utils';
import type { SiteData } from '#shared/types/site-data';

/**
 * Composable for building alternate language URLs for SEO.
 * Creates hreflang links for all supported locales.
 */
export function useAlternateLanguages(
	path: string,
	supportedLocales: string[] = [DEFAULT_LOCALE],
	siteUrl: string = '',
): Record<string, string> {
	const alternates: Record<string, string> = {};

	for (const locale of supportedLocales) {
		const altPath = addLocaleToPath(path, locale);
		alternates[locale] = siteUrl ? `${siteUrl}${altPath}` : altPath;
	}

	return alternates;
}

/**
 * Sets up hreflang alternate language links in the document head.
 */
export function setupAlternateLinks(
	alternates: Record<string, string>,
): void {
	useHead({
		link: Object.entries(alternates).map(([lang, href]) => ({
			rel: 'alternate',
			hreflang: lang,
			href,
		})),
	});
}

/**
 * Gets or creates the shared site data state.
 * Reuses existing state if available, otherwise initializes with fetched data.
 */
export function useSiteDataState(data?: SiteData | null) {
	const state = useState<SiteData | null>('site-data', () => data ?? null);

	if (!state.value && data) {
		state.value = data;
	}

	return {
		state,
		supportedLocales: computed(() => {
			const effective = state.value ?? data ?? null;
			return (effective?.supportedLocales as string[]) || [DEFAULT_LOCALE];
		}),
	};
}
