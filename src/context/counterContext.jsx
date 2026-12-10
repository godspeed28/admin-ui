import { createContext, useState } from "react";

// Create: membuat context
export const CounterContext = createContext();

// Provider: menyimpan state global count
export const CounterContextProvider = ({ children }) => {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      {children}
    </CounterContext.Provider>
  );
};