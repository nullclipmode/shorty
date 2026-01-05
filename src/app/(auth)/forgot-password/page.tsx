import { ForgotPasswordForm } from "@/components/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset your Shorty account password.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
