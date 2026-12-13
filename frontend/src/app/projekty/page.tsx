import { redirect } from "next/navigation";

// Lista projektów jest w sekcji na stronie głównej. Adres /projekty zostaje
// tylko jako przekierowanie, żeby stare linki dalej działały.
export default function ProjektyPage() {
  redirect("/#projects");
}
