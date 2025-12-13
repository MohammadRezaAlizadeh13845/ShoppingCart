import Cart from "../assets/cart.svg";
const Header = ({ refs = {}, showCart = false, setShowCart }) => {
  const scroll = (ref) => {
    if (!ref?.current) return;
    ref.current.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div
      className="w-full fixed top-0 bg-[#d5d8db] sm:h-[75px] h-[150px] w-full flex flex-col sm:flex-row items-center sm:justify-start"
      dir="rtl"
    >
      <div className="mt-[10px] sm:mt-0">
        <button
          className="w-[100px] h-[50px] rounded-lg text-[20px] font-bold mr-5 hover:bg-blue-200 hover:bg-opacity-80 bg-transparent transition-all duration-200 "
          onClick={() => scroll(refs.itemsRef)}
        >
          محصولات
        </button>
        <button
          className="w-[100px] h-[50px] rounded-lg text-[20px] font-bold mr-5 hover:bg-blue-200 hover:bg-opacity-80 bg-transparent transition-all duration-200"
          onClick={() => scroll(refs.aboutUsRef)}
        >
          درباره ما
        </button>
        <button
          className="w-[120px] h-[50px] rounded-lg text-[20px] font-bold mr-5 hover:bg-blue-200 hover:bg-opacity-80 bg-transparent transition-all duration-200"
          onClick={() => scroll(refs.contactUsRef)}
        >
          تماس با ما
        </button>
      </div>
      <div className="absolute sm:left-5 sm:top-[14px] top-[75px]">
        <button
          className="border-1 border-black  w-[150px] h-[50px]  border-[3px] border-blue-500 rounded-[10px] hover:border-red-500 transition-all duration-200 flex flex-row justify-start"
          onClick={() => {
            setShowCart(!showCart);
          }}
        >
          <img alt="shoppingcart" src={Cart} className="w-10 mr-3" />
          <p className=" mr-1 font-bold self-center text-[18px] mb-1">
            سبد خرید
          </p>
        </button>
      </div>
    </div>
  );
};

export default Header;
