"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SessionData } from "@/types/type";

export default function NotFoundWrapper({ session }: { session: SessionData }) {
  const router = useRouter();
  useEffect(() => {
    if (session && session.user) {
      router.replace("/");
    } else {
      router.replace("/login");
    }
  }, [router, session]);
  return null;
}
