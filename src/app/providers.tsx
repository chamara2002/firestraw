"use client";

import { MotionConfig } from "framer-motion";
import { StoreProvider } from "@/context/StoreContext";
import { TransitionProvider } from "@/context/TransitionContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { Toast } from "@/components/shop/Toast";
import { Intro } from "@/components/brand/Intro";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <TransitionProvider>
          <Intro />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <Toast />
        </TransitionProvider>
      </StoreProvider>
    </MotionConfig>
  );
}
