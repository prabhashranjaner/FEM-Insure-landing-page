import styled from "styled-components";
import media from "../../styles/media";

export const WrapperStyle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.5rem;
  text-align: center;

  ${media.laptop} {
    text-align: start;
    align-items: flex-start;
  }
`;

export const ImageWrapperStyle = styled.div`
  position: relative;
  height: 90px;
  width: 90px;
  border-radius: 50%;

  imh {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const HeadingStyle = styled.h3`
  font-size: 3rem;
  font-weight: 400;
`;
