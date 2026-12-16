import { redirect } from "next/navigation";

// About now lives on the home page, under Projects.
export default function AboutPage() {
  redirect("/#about");
}
