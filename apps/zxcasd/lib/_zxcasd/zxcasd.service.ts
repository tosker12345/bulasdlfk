
import { serve } from "akanjs/service";

export class ZxcasdService extends serve("zxcasd" as const, { serverMode: "batch" }, () => ({})) {}
