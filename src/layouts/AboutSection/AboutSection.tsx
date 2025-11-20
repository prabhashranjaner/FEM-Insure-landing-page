import dataArr from "../../../data.json";
import { Feature } from "../../components";
import {
  DividerStyle,
  GridStyle,
  HeadingStyle,
  SectionStyle,
} from "./AboutSection.style";

const AboutSection = () => {
  return (
    <SectionStyle>
      <DividerStyle />
      <HeadingStyle>We&apos;re different</HeadingStyle>
      <GridStyle>
        {dataArr.map((data) => (
          <Feature key={data.title} data={data} />
        ))}
      </GridStyle>
    </SectionStyle>
  );
};

export default AboutSection;
