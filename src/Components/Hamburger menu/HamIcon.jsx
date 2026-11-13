import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { useStore } from "../../Store/useStore";

const HamIcon = () => {
  const isOpen = useStore((state) => state.isHamIconClicked);
  const toggle = useStore((state) => state.setisHamIconClicked);
  return (
    <button id="menu-toggle" type="button" className="menu-toggle" aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen} aria-controls="sidebar" onClick={() => toggle()}>
      {isOpen ? <RxCross2 size={22} aria-hidden="true" /> : <GiHamburgerMenu size={20} aria-hidden="true" />}
    </button>
  );
};
export default HamIcon;
