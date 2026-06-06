
import { serviceDictionary } from "akanjs/dictionary";

import type { ZxcasdEndpoint } from "./zxcasd.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<ZxcasdEndpoint>((fn) => ({}))
  .translate({});
