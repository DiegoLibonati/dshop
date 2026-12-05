import type { HeaderOption, HeaderOptionId } from "@container/types/app";
import type { Locale } from "shared-core/sdk";

import { lang } from "@container/constants/lang";
import { HEADER_OPTION_HREFS } from "@container/constants/vars";

export const getHeaderOptions = (lng: Locale): HeaderOption[] => {
  const options = lang[lng].header.options;

  return (Object.keys(options) as HeaderOptionId[]).map((optionId) => {
    const option = options[optionId];
    const href = HEADER_OPTION_HREFS[optionId];

    return {
      id: optionId,
      name: option,
      ...(href ? { href } : {}),
      isMenu: false,
      open: false,
    };
  });
};
