import { supabase } from "#lib/supabase/client.js";
import { response } from "super-sitemap/sveltekit";

export async function GET({ url: { origin } }) {
	const { data: blogs } = await supabase.from("blogs").select("slug");

	return response({
		excludeRoutePatterns: [/\/test/u, /\/private/u],
		paramValues: {
			"/blog/[blog]": blogs ? blogs.map((b) => b.slug) : [],
		},
		origin,
	});
}
