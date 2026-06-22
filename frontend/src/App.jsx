import { Outlet } from "react-router-dom";
import Header from "./component/Header";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import { setDataProduct } from "./redux/productSlice";
import { useDispatch } from "react-redux";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_SERVER_DOMAIN}/product`);
        const resData = await res.json();
        dispatch(setDataProduct(resData));
      } catch {
        console.error("Failed to fetch products");
      }
    })();
  }, [dispatch]);

  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <div>
        <Header />
        <main className="pt-16 bg-stone-50 min-h-screen">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default App;
