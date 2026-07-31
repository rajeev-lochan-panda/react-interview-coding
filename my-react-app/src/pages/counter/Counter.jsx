import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const handleDecrement = () => {
    if(count === 0) return
    setCount(count - 1);
  };
  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <div>The count is: {count}</div>
      <div>
        <button onClick={handleDecrement}>Decrrement</button>
      </div>
      <div>
        <button onClick={handleIncrement}>Increment</button>
      </div>
    </div>
  );
};

export default Counter;
