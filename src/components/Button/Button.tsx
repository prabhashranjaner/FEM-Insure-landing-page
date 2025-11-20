import { ButtonElStyle } from "./Button.style";

const Button = ({ children }: { children: string }) => {
  return <ButtonElStyle>{children}</ButtonElStyle>;
};

export default Button;
