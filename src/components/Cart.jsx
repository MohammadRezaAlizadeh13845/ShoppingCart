import CartItem from "./CartItem";
import Mushroom from "../assets/mushroom.svg";
import Tomato from "../assets/tomato.svg";
import Cucumber from "../assets/cucumber.svg";
const Cart = ({ numbers, setNumbers }) => {
  return (
    <div className="w-[90%] bg-gray-300 rounded-[30px] p-10 mx-auto flex flex-col xl:flex-row">
      <div className="flex flex-col sm:flex-row mx-auto">
        <div className="sm:mr-5 xl:mr-[50px]">
          <CartItem
            image={Mushroom}
            name="قارچ"
            price="33000"
            number={numbers.mushroom}
            setNumbers={setNumbers}
            itemKey="mushroom"
          />
        </div>
        <div className="mt-5 sm:mt-0">
          <CartItem number={numbers.carrot} setNumbers={setNumbers} />
        </div>
      </div>
      <div className="flex flex-col sm:flex-row mx-auto mt-5 xl:mt-0">
        <div className="sm:mr-5 xl:mr-[50px] ">
          <CartItem
            image={Tomato}
            name="گوجه"
            price="13000"
            number={numbers.tomato}
            setNumbers={setNumbers}
            itemKey="tomato"
          />
        </div>
        <div className="mt-5 sm:mt-0">
          <CartItem
            image={Cucumber}
            name="خیار"
            price="15000"
            number={numbers.cucumber}
            setNumbers={setNumbers}
            itemKey="cucumber"
          />
        </div>
      </div>
    </div>
  );
};

export default Cart;
