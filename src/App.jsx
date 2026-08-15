import React, { useContext, useEffect } from "react";
import Routing from "./router/Router";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import { DataContext } from "./Components/DataProvider/DataProvider";
import { Type } from "./Utility/Actiontype";

const App = () => {
  const [, dispatch] = useContext(DataContext);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      dispatch({ type: Type.SET_USER, user: user || null });
    });
    return () => unsubscribe();
  }, []);

  return (
    <div>
      <Routing />
    </div>
  );
};

export default App;
