"use server";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const getUserById = async (id: string) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        accounts: true,
      },
    });

    return user;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const getAccountUserByUserId = async (userId: string) => {
  try {
    const account = await prisma.account.findFirst({
      where: {
        userId,
      },
    });

    return account;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const currentUser = async () => {
  const user = await auth();
  return user?.user;
};
