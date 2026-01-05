import { AuthForm } from "@/components/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your Shorty account and start shortening links.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
