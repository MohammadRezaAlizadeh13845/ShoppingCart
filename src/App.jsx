import { useRef, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Items from "./components/Items";
import Cart from "./components/Cart";

function App() {
  const [numbers, setNumbers] = useState({
    carrot: 0,
    mushroom: 0,
    cucumber: 0,
    tomato: 0,
  });
  const [showCart, setShowCart] = useState(false);
  const itemsRef = useRef(null);
  const aboutUsRef = useRef(null);
  const contactUsRef = useRef(null);
  const refs = {
    itemsRef: itemsRef,
    aboutUsRef: aboutUsRef,
    contactUsRef: contactUsRef,
  };
  return (
    <div>
      <Header refs={refs} showCart={showCart} setShowCart={setShowCart} />

      <div
        ref={itemsRef}
        className="mt-[175px] sm:mt-[100px] text-black scroll-mt-[175px] sm:scroll-mt-[100px]"
      >
        <Items numbers={numbers} setNumbers={setNumbers} />
        {showCart && (
          <div className="fixed inset-0 bg-black/60 overflow-auto">
            {" "}
            <div className="mt-10 mb-10">
              <Cart numbers={numbers} setNumbers={setNumbers} />
            </div>
            <button
              onClick={() => setShowCart(null)}
              className="absolute top-4 right-4 text-white text-2xl"
            >
              ✕
            </button>
          </div>
        )}
      </div>
      <div
        ref={aboutUsRef}
        className="mt-[150px] text-black scroll-mt-[150px] sm:scroll-mt-[75px] mr-10 ml-10"
        dir="rtl"
      >
        <h1 className="text-[25px] font-bold">درباره ما</h1>
        <h1>
          ما باور داریم که سلامتی از دل طبیعت آغاز می‌شود. به همین دلیل، مأموریت
          ما رساندن سبزیجات تازه و باکیفیت به خانه‌های شماست؛ درست همان‌طور که
          اگر خودتان هر روز از بازار محلی خرید می‌کردید.
          <br /> - 🌱 تازگی روزانه: محصولات ما هر روز از مزارع و تأمین‌کنندگان
          معتبر تهیه می‌شوند تا شما طعم واقعی سبزیجات تازه را تجربه کنید. <br />
          - 🚚 تحویل سریع و آسان: تنها با چند کلیک، سفارش خود را ثبت کنید و
          سبزیجات تازه را درب منزل تحویل بگیرید.
          <br /> - 🤝 اعتماد و کیفیت: ما متعهدیم بهترین کیفیت را با قیمت منصفانه
          ارائه دهیم و تجربه‌ای مطمئن برای خرید آنلاین سبزیجات بسازیم. هدف ما
          ساده است: ایجاد پلی میان طبیعت و زندگی روزمره شما، تا همیشه سبزیجات
          سالم و تازه در دسترس‌تان باشد.
        </h1>
      </div>
      <div
        ref={contactUsRef}
        className="mt-[150px] text-black scroll-mt-[150px] sm:scroll-mt-[75px] mb-10 mr-10 "
        dir="rtl"
      >
        <h1 className="text-[25px] font-bold">تماس با ما</h1>
        <h1>alizadehreza328@gmail.com</h1>
      </div>
    </div>
  );
}

export default App;
