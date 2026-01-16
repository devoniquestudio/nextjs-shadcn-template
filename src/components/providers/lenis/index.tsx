"use client";

import { ReactNode } from "react";
import { useLenis } from "@/hooks/use-lenis";
import NProgressBar from "./_components/navigation-progressbar";
import ScrollProgressButton from "./_components/scroll-progress-button";

interface LenisProviderProps {
  children: ReactNode;
}

export const LenisProvider = ({ children }: LenisProviderProps) => {
  useLenis();

  return (
    <>
      <NProgressBar color="#EDEDED" height={3} />
      {children}
      <ScrollProgressButton />
    </>
  );
};