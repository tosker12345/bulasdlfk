
import { endpoint, internal } from "akanjs/signal";

import * as srv from "../srv";

export class ZxcasdInternal extends internal(srv.zxcasd, () => ({})) {}

export class ZxcasdEndpoint extends endpoint(srv.zxcasd, () => ({})) {}
  