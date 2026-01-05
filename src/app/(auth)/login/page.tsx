import { AuthForm } from "@/components/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your Shorty account.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
