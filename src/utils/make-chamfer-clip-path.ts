import { Corner } from "$src/types";

interface IProps {
	[Corner.Tr]?: string | null;
	[Corner.Tl]?: string | null;
	[Corner.Br]?: string | null;
	[Corner.Bl]?: string | null;
}

export const makeChamferClipPath = ({ tl, tr, br, bl }: IProps) => {
	return `polygon(
    0px 100%,
    0px ${tl},
    ${tl} 0px,
    100% 0px,
    calc(100% - ${tr}) 0px,
    100% ${tr},
    100% calc(100% - ${br}),
    calc(100% - ${br}) 100%,
    ${bl} 100%,
    0px calc(100% - ${bl})
  );`;
};
