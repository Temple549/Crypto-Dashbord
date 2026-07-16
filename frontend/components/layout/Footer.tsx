import { APP_NAME } from "../../constants/app.constants";
import { JSX } from "react/jsx-runtime";


export function Footer(): JSX.Element {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          © {new Date().getFullYear()} {APP_NAME}. Market data provided by
          CoinGecko.
        </p>
        <p className="site-footer__status">
          <span aria-hidden="true" />
          Live market infrastructure
        </p>
      </div>
    </footer>
  );
}
