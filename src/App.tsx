import { Suspense } from "react";
import "./App.css";
import { RouterProvider } from "react-router-dom";
import { views } from "./views";
import Loading from "./loading";

const App = () => {
  return (
    <Suspense fallback={<Loading />}>
      <RouterProvider router={views} fallbackElement={<Loading />} />
    </Suspense>
  );
};

export default App;
