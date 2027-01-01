import Binary from "lucide-solid/icons/binary";
import BrainCircuit from "lucide-solid/icons/brain-circuit";
import Code from "lucide-solid/icons/code";
import Library from "lucide-solid/icons/library";
import Network from "lucide-solid/icons/network";
import Puzzle from "lucide-solid/icons/puzzle";
import Sort from "lucide-solid/icons/arrow-down-wide-narrow";
import TrendingUp from "lucide-solid/icons/trending-up";
import { Dynamic } from "solid-js/web";
import type { PoolId } from "../data/types";

const ICONS: Record<PoolId, typeof Code> = {
  code: Code,
  vector: TrendingUp,
  sort: Sort,
  ds: Network,
  tough: BrainCircuit,
  adm: Library,
  bits: Binary,
  pattern: Puzzle,
};

export function PoolIcon(props: { pool: PoolId }) {
  return <Dynamic component={ICONS[props.pool]} />;
}
