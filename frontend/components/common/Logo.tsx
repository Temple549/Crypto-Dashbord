import Link from "next/link";

import { APP_NAME } from "../../constants/app.constants";
import { JSX } from "react/jsx-runtime";

export function Logo(): JSX.Element {
  return (
    <Link className="brand-logo" href="/" aria-label={`${APP_NAME} home`}>
      <span className="brand-logo__mark" aria-hidden="true">
        ₿
      </span>
      <span className="brand-logo__text">{APP_NAME}</span>
    </Link>
  );
}
    