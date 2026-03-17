import { useEffect, useState, useRef } from "react";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { Preloader } from "../ui/Preloader";
import { TopBar } from "./TopBar";
import { Header } from "./Header";
import { Footer } from "./Footer";


const MIN_DURATION = 700;

export function RootLayout() {
  const routerState = useRouterState();
  const isLoading = routerState.status === "pending";

  const [show, setShow] = useState(true);
  const [minReady, setMinReady] = useState(false);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  // Reset minReady during render if loading starts
  if (isLoading && minReady) {
    setMinReady(false);
  }

  // Handle first load timer
  useEffect(() => {
    if (isFirstLoad) {
      const timer = setTimeout(() => {
        setMinReady(true);
        setIsFirstLoad(false);
      }, MIN_DURATION);
      
      return () => clearTimeout(timer);
    }
  }, [isFirstLoad]);

  // Handle loading timer - only set timeouts, no direct state updates
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    
    if (isLoading) {
      timer = setTimeout(() => {
        setMinReady(true);
      }, MIN_DURATION);
    } else if (!isFirstLoad) {
      timer = setTimeout(() => {
        setMinReady(true);
      }, MIN_DURATION);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isLoading, isFirstLoad]);

  // Calculate show value during render
  const calculatedShow = (() => {
    if (isFirstLoad) {
      return !minReady;
    }
    
    if (isLoading) {
      return true;
    }
    
    if (minReady) {
      return false;
    }
    
    return show;
  })();

  // Update show if needed (during render)
  if (calculatedShow !== show) {
    setShow(calculatedShow);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Preloader show={show} />
      <TopBar />
      <Header />
      <main className="flex-1 pt-20 lg:pt-[124px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}