import { Button } from "../../components";
import {
  ButtonWrapperStyle,
  ContentStyle,
  DividerStyle,
  HeadingStyle,
  ImageWrapperStyle,
  SectionStyle,
  SectionWrapperStyle,
} from "./HeroSection.style";

const HeroSection = () => {
  return (
    <SectionStyle>
      <SectionWrapperStyle>
        <ImageWrapperStyle></ImageWrapperStyle>
        <ContentStyle>
          <DividerStyle />
          <HeadingStyle>
            Humanizing <span>your insurance.</span>
          </HeadingStyle>
          <p>
            {" "}
            Get your life insurance coverage easier and faster. We blend our
            expertise and technology to help you find the plan that’s right for
            you. Ensure you and your loved ones are protected.
          </p>
          <ButtonWrapperStyle>
            <Button>View plans</Button>
          </ButtonWrapperStyle>
        </ContentStyle>
      </SectionWrapperStyle>
    </SectionStyle>
  );
};

export default HeroSection;
