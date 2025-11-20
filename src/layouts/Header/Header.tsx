import type { Dispatch, SetStateAction } from "react";
import { Logo, NavList } from "../../components";
import {
  DesktopNavigationStyle,
  HamburgerWrapperStyle,
  HeaderElStyle,
  HeaderWrapperStyle,
} from "./Header.styles";

const Header = ({ isMenuActive, setIsMenuActive }: PropsType) => {
  return (
    <HeaderElStyle>
      <HeaderWrapperStyle>
        <div>
          <Logo />
        </div>

        <div>
          <DesktopNavigationStyle>
            <NavList />{" "}
          </DesktopNavigationStyle>
          <HamburgerWrapperStyle>
            {isMenuActive ? (
              <img
                src="/images/icon-close.svg"
                alt="close"
                onClick={() => setIsMenuActive(false)}
              />
            ) : (
              <img
                src="/images/icon-hamburger.svg"
                alt="hamburger"
                onClick={() => setIsMenuActive(true)}
              />
            )}
          </HamburgerWrapperStyle>
        </div>
      </HeaderWrapperStyle>
    </HeaderElStyle>
  );
};

export default Header;

type PropsType = {
  isMenuActive: boolean;
  setIsMenuActive: Dispatch<SetStateAction<boolean>>;
};
