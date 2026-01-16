import { CiHeart, CiShoppingCart, CiUser } from "react-icons/ci";
import Logo from "./Logo";
import QuickTip from "./QuickTip";
import Searchbar from "./Searchbar";
import UserAction from "./UserAction";
import { useState } from "react";

function Header() {
  const [amount, setAmount] = useState<number>(0.0);
  return (
    <header className="flex flex-col gap-4 py-4 px-8  bg-blue-600">
      <div className="flex grow gap-4">
        <Logo />
        <QuickTip />
        <Searchbar />
        <ul className="flex gap-8">
          <UserAction icon={<CiHeart />} label="Reorder" subLabel="My Items" />
          <UserAction icon={<CiUser />} label="Sign in" subLabel="Account" />
          <UserAction
            icon={<CiShoppingCart />}
            label={`$${amount.toFixed(2)}`}
          />
        </ul>
      </div>
    </header>
  );
}

export default Header;
