import { Logo } from "../../components";
import {
  FooterElStyle,
  FooterHeaderStyle,
  FooterListStyle,
  FooterWraperStyle,
  GridChildStyle,
  GridStyle,
  IconsStyle,
} from "./Footer.style";

const Footer = () => {
  return (
    <FooterElStyle>
      <FooterWraperStyle>
        <FooterHeaderStyle>
          <Logo />

          <IconsStyle>
            <img src="/images/icon-facebook.svg" alt="facebook" />
            <img src="/images/icon-twitter.svg" alt="facebook" />
            <img src="/images/icon-pinterest.svg" alt="facebook" />
            <img src="/images/icon-instagram.svg" alt="facebook" />
          </IconsStyle>
        </FooterHeaderStyle>
        <GridStyle>
          <GridChildStyle>
            <h4> Our company</h4>
            <FooterListStyle>
              <li>How we work</li>
              <li>Why insure?</li>
              <li>View plans</li>
              <li>Reviews</li>
            </FooterListStyle>
          </GridChildStyle>
          <GridChildStyle>
            <h4> Help me</h4>
            <FooterListStyle>
              <li>Faq</li>
              <li>Terms to use</li>
              <li>Privacy policy</li>
              <li>Cokkies</li>
            </FooterListStyle>
          </GridChildStyle>{" "}
          <GridChildStyle>
            <h4> Contact</h4>
            <FooterListStyle>
              <li>Sales</li>
              <li>Support</li>
              <li>Live chat</li>
            </FooterListStyle>
          </GridChildStyle>{" "}
          <GridChildStyle>
            <h4> Others</h4>
            <FooterListStyle>
              <li>Careers</li>
              <li>Press</li>
              <li>Licences</li>
            </FooterListStyle>
          </GridChildStyle>
        </GridStyle>
      </FooterWraperStyle>
    </FooterElStyle>
  );
};

export default Footer;
