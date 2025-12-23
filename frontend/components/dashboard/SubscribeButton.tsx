"use client";

import { useSession, signIn } from "next-auth/react";
import { api } from "@/lib/api";
import { Button } from "@/components/common/Button";

type SubscribeButtonProps = {
  plan: string;
};

export function SubscribeButton({ plan }: SubscribeButtonProps) {
  const { data: session } = useSession();


  const handleClick = async () => {
    if (!session) {
      await signIn(undefined, { callbackUrl: "/pricing" });
      return;
    }

    const accessToken = (session as any).accessToken as string | undefined;
    if (!accessToken) {
      console.error("Нет accessToken в сессии");
      return;
    }

    try {
      await api.post(
        "/subscriptions",
        { plan },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );
    } catch (error) {
      console.error("Не удалось оформить подписку", error);
    }
  };

  return (
    <Button size="sm" onClick={handleClick}>
      Оформить
    </Button>
  );
}
