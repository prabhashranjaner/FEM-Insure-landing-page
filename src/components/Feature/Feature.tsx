import { HeadingStyle, ImageWrapperStyle, WrapperStyle } from "./Feature.style";

const Feature = ({ data }: { data: DataType }) => {
  return (
    <WrapperStyle>
      <ImageWrapperStyle>
        <img src={`/images/icon-${data.image}.svg`} alt={data.image} />
      </ImageWrapperStyle>
      <HeadingStyle>{data.title}</HeadingStyle>
      <p>{data.content}</p>
    </WrapperStyle>
  );
};

export default Feature;

export interface DataType {
  image: string;
  title: string;
  content: string;
}
