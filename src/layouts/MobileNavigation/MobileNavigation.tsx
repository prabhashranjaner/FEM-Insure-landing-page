import { NavList } from "../../components";
import { WrapperStyle } from "./MobileNavigation.style";

const MobileNavigation = ({ isMenuActive }: { isMenuActive: boolean }) => {
  return (
    <WrapperStyle className={isMenuActive ? "active" : ""}>
      <nav>
        <NavList />{" "}
      </nav>
    </WrapperStyle>
  );
};

export default MobileNavigation;
