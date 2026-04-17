import { Link } from "react-router-dom";
import ContentWrapper from "../components/ContentWrapper";

const Footer = () => {
  return (
    <footer className="px-4 pt-4 w-full flex bg-[#FF4800] border-t-4 border-[#000000] text-black lg:pb-40">
      <ContentWrapper>
        <aside>
          <div>
            <p className="text-base md:text-lg font-light">
              Copyright © 2023 - Made With 🖤 by{" "}
              <span className="font-bold capitalize">
                Vivek Shirmali
              </span>
            </p>
          </div>
        </aside>
      </ContentWrapper>
    </footer>
  );
};
export default Footer;
