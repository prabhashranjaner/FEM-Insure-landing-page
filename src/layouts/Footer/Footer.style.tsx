import styled from "styled-components";
import media from "../../styles/media";
import { Wrapper } from "../../styles/shared";

export const FooterElStyle = styled.footer`
  position: relative;
  background-color: #f5f5f5;
  background-image: url(/images/bg-pattern-footer-mobile.svg);
  background-repeat: no-repeat;
  background-size: 100% auto;

  ${media.tablet} {
    background-image: url(/images/bg-pattern-footer-desktop.svg);
    background-size: auto;
  }
`;

export const FooterWraperStyle = styled(Wrapper)`
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
  padding: 8rem 2.4rem;
`;

export const FooterHeaderStyle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;

  ${media.tablet} {
    flex-direction: row;
    justify-content: space-between;
  }
`;

export const IconsStyle = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;

  img {
    cursor: pointer;
    transition: all 0.3s;
  }

  img:hover {
    transform: scale(1.1);
  }
`;

export const GridStyle = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  text-transform: uppercase;
  text-align: center;
  border-top: 1px solid #e0e0e0;
  padding-block: 3.5rem;

  ${media.tablet} {
    text-align: start;
  }
`;

export const GridChildStyle = styled.div`
  h4 {
    color: var(--col-gray);
    font-size: 1.6rem;
    margin-bottom: 3.5rem;
  }
`;

export const FooterListStyle = styled.ul`
  color: var(--col-dark);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.6rem;

  li {
    font-size: 1.6rem;
    cursor: pointer;
    font-weight: 700;
  }

  ${media.tablet} {
    align-items: flex-start;

    li {
      position: relative;

      &::after {
        content: "";
        position: absolute;
        bottom: -5px;
        left: 0;
        width: 0;
        height: 3px;
        background-color: white;
        transition: all 0.5s;
      }

      &:hover::after {
        width: 100%;
      }
    }
  }
`;
