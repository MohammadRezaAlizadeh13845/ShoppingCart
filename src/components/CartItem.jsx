import img from "../assets/carrot.svg";
import plus from "../assets/plus.svg";
import minus from "../assets/minus.svg";
const CartItem = ({
  image = img,
  price = "23000",
  name = "هویج",
  number,
  setNumbers,
  itemKey = "carrot",
}) => {
  return (
    <div className="w-[250px] h-[425px] bg-[#2596be] rounded-[10px] flex flex-col items-center">
      <div
        id="image"
        className="bg-white rounded-lg p-3 w-[200px] h-[200px] flex flex-col justify-center items-center mt-5"
      >
        <img alt="item" src={image} className="w-[150px]" />
      </div>
      <div
        id="info"
        className="rounded-[10px] w-[200px] h-[150px] mt-5 flex flex-row p-2 border-[3px] border-[#063970]"
      >
        <div
          id="purchase-button"
          className="  w-1/3 flex flex-col items-center justify-center"
        >
          <button
            className="w-[40px] h-[40px] rounded-full hover:bg-blue-100 hover:bg-opacity-30 active:bg-opacity-10 transition-all duration-200"
            onClick={() => {
              setNumbers((prev) => ({
                ...prev,
                [itemKey]: Math.min(prev[itemKey] + 1, 5),
              }));
              console.log(number);
            }}
          >
            <img alt="plus" src={plus} className="w-[40px] h-[40px]" />
          </button>
          <button
            className="w-[40px] h-[40px] rounded-full hover:bg-blue-100 hover:bg-opacity-30 active:bg-opacity-10 transition-all duration-200 mt-5"
            onClick={() => {
              setNumbers((prev) => ({
                ...prev,
                [itemKey]: Math.max(prev[itemKey] - 1, 0),
              }));
              console.log(number);
            }}
          >
            <img alt="minus" src={minus} className="w-[40px] h-[40px]" />
          </button>
        </div>
        <div
          id="price/name"
          className="  w-2/3 flex flex-col justify-center items-end"
        >
          <div className="text-lg font-bold">{name}</div>
          <div className="text-lg mt-2 font-bold">قیمت: {price}</div>
          <div className="text-lg mt-2 font-bold">تعداد: {number}/5</div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
