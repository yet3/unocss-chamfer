import { makeChamferClipPath } from "$utils/make-chamfer-clip-path";
import { Corner } from "./types";

const CORNER_VAR = "--chamfer";
const BORDER_VAR = "--chamfer-border";

export const CORNER_VARS: Record<Corner, string> = {
	[Corner.Tl]: `${CORNER_VAR}-${Corner.Tl}`,
	[Corner.Tr]: `${CORNER_VAR}-${Corner.Tr}`,
	[Corner.Br]: `${CORNER_VAR}-${Corner.Br}`,
	[Corner.Bl]: `${CORNER_VAR}-${Corner.Bl}`,
};

export const BORDER_VARS: Record<Corner, string> = {
	[Corner.Tl]: `${BORDER_VAR}-${Corner.Tl}`,
	[Corner.Tr]: `${BORDER_VAR}-${Corner.Tr}`,
	[Corner.Br]: `${BORDER_VAR}-${Corner.Br}`,
	[Corner.Bl]: `${BORDER_VAR}-${Corner.Bl}`,
};

export const CHAMFER_CLIP_PATH = makeChamferClipPath({
	tl: `var(${CORNER_VARS[Corner.Tl]}, 0px)`,
	tr: `var(${CORNER_VARS[Corner.Tr]}, 0px)`,
	br: `var(${CORNER_VARS[Corner.Br]}, 0px)`,
	bl: `var(${CORNER_VARS[Corner.Bl]}, 0px)`,
});
