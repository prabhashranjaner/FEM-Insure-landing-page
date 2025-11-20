import styled from "styled-components";
import { Wrapper } from "../../styles/shared";
import media from "../../styles/media";

export const HeaderElStyle = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  transition: 0.7s;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  background-color: var(--col-light);
`;

export const HeaderWrapperStyle = styled(Wrapper)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--height-header);
`;

export const DesktopNavigationStyle = styled.nav`
  display: none;
  ${media.tablet} {
    display: block;
  }
`;

export const HamburgerWrapperStyle = styled.div`
  cursor: pointer;
  ${media.tablet} {
    display: none;
  }
`;
