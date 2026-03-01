import { type Rule, symbols } from "unocss";
import { Corner } from "$src/types";

const makeCornerRule = (_corner: Corner): Rule => [
	/^chamfer-border-(\d+)$/,
	([, d]) => {
		return [
			{
				"--chamfer-b-width": `${d}px`,
				position: "relative",
			},
			{
				[symbols.selector]: (selector) => `${selector}::before`,
				"--chamfer-b-inner-full": "calc(100% - var(--chamfer-b-width))",
				content: "''",
				position: "absolute",
				top: 0,
				left: 0,
				width: "100%",
				height: "100%",
				background: "var(--chamfer-b-color, black)",
				"clip-path": `polygon( 0% var(--chamfer-tl, 0px), var(--chamfer-tl, 0px) 0%, calc(100% - var(--chamfer-tr, 0px)) 0%, 100% var(--chamfer-tr, 0px), 100% calc(100% - var(--chamfer-br, 0px)), calc(100% - var(--chamfer-br, 0px)) 100%, var(--chamfer-bl, 0px) 100%, 0% calc(100% - var(--chamfer-bl, 0px)), 0% var(--chamfer-tl, 0px), var(--chamfer-b-width) calc(var(--chamfer-tl, 0px) + var(--chamfer-b-width) * 0.414), var(--chamfer-b-width) calc(100% - var(--chamfer-bl, 0px) - var(--chamfer-b-width) * 0.414), calc(var(--chamfer-bl, 0px) + var(--chamfer-b-width) * 0.414) var(--chamfer-b-inner-full), calc(100% - var(--chamfer-br, 0px) - var(--chamfer-b-width) * 0.414) var(--chamfer-b-inner-full), var(--chamfer-b-inner-full) calc(100% - var(--chamfer-br, 0px) - var(--chamfer-b-width) * 0.414), var(--chamfer-b-inner-full) calc(var(--chamfer-tr, 0px) + var(--chamfer-b-width) * 0.414), calc(100% - var(--chamfer-tr, 0px) - var(--chamfer-b-width) * 0.414) var(--chamfer-b-width), calc(var(--chamfer-tl, 0px) + var(--chamfer-b-width) * 0.414) var(--chamfer-b-width), var(--chamfer-b-width) calc(var(--chamfer-tl, 0px) + var(--chamfer-b-width) * 0.414))`,
			},
		];
	},
	{
		autocomplete: [`chamfer-border-<num>`],
	},
];

export const chamferBorderRules: Rule[] = [
	...Object.values(Corner).map((corner) => makeCornerRule(corner)),
	[
		/^chamfer-border-(.+)$/,
		([, c], { theme }) => {
			const colors = (theme as Record<string, unknown>).colors as Record<
				string,
				unknown
			>;
			if (!colors || !c) return {};
			const parts = c.split("-");

			const colorKey = parts[0];
			if (!colorKey) return {};
			const mainColor = colors[colorKey];
			if (mainColor) {
				if (typeof mainColor === "object") {
					const key = parts[1];

					const mc = mainColor as Record<string, unknown>;
					const subColor = key ? (mc[key] ?? mc.DEFAULT) : mc.DEFAULT;
					if (!subColor) return;

					return {
						"--chamfer-b-color": subColor as string,
					};
				}

				return {
					"--chamfer-b-color": mainColor as string,
				};
			}
			return {};
		},

		{
			autocomplete: "chamfer-border-$colors",
		},
	],
];
