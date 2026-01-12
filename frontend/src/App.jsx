import Home from "./components/Home";
import LogIn from "./components/LogIn";
import PageNotFound from "./components/PageNotFound";
import SignUp from "./components/SignUp";
import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const App = () => {
  const token = localStorage.getItem("jwt");
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={token ? <Home /> : <Navigate to={"/login"} />}
        />
        <Route path="/login" element={<LogIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <Toaster />
    </>
  );
};

export default App;
