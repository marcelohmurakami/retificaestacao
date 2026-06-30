import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Página para os usuários realizarem o login e acessar a área do cliente",
};

export default function pageLogin() {
  return <h1>Área do cliente</h1>;
}