import { paraglideMiddleware } from "#lib/paraglide/server.js";
import type { Theme } from "#lib/themes.js";
import { sequence, type Handle } from "@sveltejs/kit/hooks";

const handleParaglide: Handle = ({ event, resolve }) =>
	paraglideMiddleware(event.request, ({ request, locale }) => {
		event.request = request;

		return resolve(event, {
			transformPageChunk: ({ html }) => html.replace("%paraglide.lang%", locale),
		});
	});

export const handleTheme: Handle = async ({ event, resolve }) => {
	const theme = event.cookies.get("theme") as Theme | undefined;

	return await resolve(event, {
		transformPageChunk: ({ html }) => {
			if (theme) {
				return html.replace("%theme%", theme);
			} else {
				return html.replace(`data-theme="%theme%"`, "");
			}
		},
	});
};

export const handle = sequence(handleParaglide, handleTheme);
