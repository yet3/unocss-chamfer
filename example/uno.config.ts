import { defineConfig } from "unocss";
import chamfer from "../dist";

export default defineConfig({
	rules: [...chamfer.rules],
});
