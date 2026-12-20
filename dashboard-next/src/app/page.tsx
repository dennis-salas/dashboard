import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("/dashboard/main");
  return (
    <>
    <h1 className="text-3xl font-bold underline">
      Hola mundo
    </h1>
    </>
  );
}
