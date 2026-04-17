import { $fetch } from 'ofetch';
import type { QueryFilter } from '@directus/sdk';
import {
	aggregate,
	createDirectus,
	createItem,
	readItem,
	readItems,
	readMe,
	readSingleton,
	rest,
	updateItem,
	uploadFiles,
	withToken,
} from '@directus/sdk';

const {
	public: { directusUrl },
} = useRuntimeConfig();

const directusServer = createDirectus<Schema>(directusUrl as string, {
	globals: {
		fetch: $fetch,
	},
}).with(rest());

export {
	directusServer,
	readItem,
	readItems,
	readMe,
	readSingleton,
	createItem,
	updateItem,
	withToken,
	aggregate,
	uploadFiles,
};
export type { QueryFilter };
