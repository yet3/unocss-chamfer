import type { Rule } from "unocss";
import { chamferBorderRules } from "$rules/chamfer-border-rules";
import { chamferClipPathRules } from "$rules/chamfer-clip-path-rules";

const rules: Rule[] = [...chamferClipPathRules, ...chamferBorderRules];

export default {
	rules,
};
