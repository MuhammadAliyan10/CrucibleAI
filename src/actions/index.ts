"use server";

export async function healthCheckAction() {
  return { status: "ok" };
}
