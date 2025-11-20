import styled from "styled-components";
import media from "../../styles/media";

export const WrapperStyle = styled.div`
  position: fixed;
  inset: 0;
  transform: translateX(-100%);
  transition: all 0.3s;
  z-index: 50;
  background-color: var(--col-dark);
  background-image: url(/images/bg-pattern-mobile-nav.svg);
  background-repeat: no-repeat;
  background-position: 100% bottom;
  background-size: 100%;
  padding: 14rem 2.4rem;

  &.active {
    transform: translateX(0);
  }

  ${media.tablet} {
    display: none;
  }
`;
