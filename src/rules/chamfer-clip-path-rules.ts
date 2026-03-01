import type { Rule } from "unocss";
import { CHAMFER_CLIP_PATH, CORNER_VARS } from "$src/consts";
import { Corner } from "$src/types";

const makeCornerRule = (corner: Corner): Rule => [
	new RegExp(`^chamfer-${corner}-(\\d+)$`),
	([, d]) => {
		return {
			[CORNER_VARS[corner]]: `${d || 0}px`,
			"clip-path": CHAMFER_CLIP_PATH,
		};
	},
	{
		autocomplete: [`chamfer-${corner}-<num>`],
	},
];

export const chamferClipPathRules: Rule[] = [
	[
		/^chamfer(-(\d+)){1,4}$/,
		([str]) => {
			const values = str.replaceAll("chamfer-", "").split("-");
			return {
				[CORNER_VARS[Corner.Tl]]: `${values[0] || 0}px`,
				[CORNER_VARS[Corner.Tr]]: `${values[1] || 0}px`,
				[CORNER_VARS[Corner.Br]]: `${values[2] || 0}px`,
				[CORNER_VARS[Corner.Bl]]: `${values[3] || 0}px`,
				"clip-path": CHAMFER_CLIP_PATH,
			};
		},
		{
			autocomplete: Array.from({ length: 4 }).map(
				(_, idx) => `chamfer${"-<num>".repeat(idx + 1)}`,
			),
		},
	],
	...Object.values(Corner).map((corner) => makeCornerRule(corner)),
];
