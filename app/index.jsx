import { Redirect } from "expo-router";

export default function Index() {
  // Keep root simple and redirect to dashboard
  return <Redirect href="/dashboard" />;
}