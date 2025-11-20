import { Button } from "../../components";
import {
  HeadingStyle,
  SectionStyle,
  SectionWrapperStyle,
} from "./MoreSection.style";

const SectionTwo = () => {
  return (
    <SectionStyle>
      <SectionWrapperStyle>
        <HeadingStyle>Find out more about bow we work</HeadingStyle>
        <Button>How we work</Button>
      </SectionWrapperStyle>
    </SectionStyle>
  );
};

export default SectionTwo;
