import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Counter from "./pages/counter/Counter";
import Todo from "./pages/todo/Todo";
import SearchDebounce from "./pages/search-debounce/SearchDebounce";
import InfiniteScroll from "./pages/infine-scroll/InfiniteScroll";
import Pagination from "./pages/pagination/Pagination";
import Modal from "./pages/modal/Modal";
import Carousel from "./pages/carousel/Carousel";
import StarRating from "./pages/star-rating/StarRating";
import OTPInput from "./pages/OTP-input/OTPInput";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <Counter /> */}
      {/* <Todo /> */}
      {/* <SearchDebounce /> */}
      {/* <InfiniteScroll /> */}
      {/* <Pagination /> */}
      {/* <Modal /> */}
      <Carousel />
      <StarRating />
      <OTPInput />
    </>
  );
}

export default App;
