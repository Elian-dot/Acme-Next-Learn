import { FaReact } from "react-icons/fa";
import { bebas } from "@/app/ui/fonts";

const Logo = () => {
  return (
    <div
      className={`${bebas.className} flex flex-row items-center leading-none`}
    > 
      <FaReact className="h-20 w-20 rotate-[15deg]" />
      <p className="text-[30px] ml-3">AnjrotDev</p>
    </div>
  );
};

export default Logo;