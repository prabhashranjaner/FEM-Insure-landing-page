import styled from "styled-components";
import media from "../../styles/media";

export const LogoWrapperStyle = styled.div`
  position: relative;
  height: 2rem;
  width: 120px;

  ${media.tablet} {
    width: 140px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;
