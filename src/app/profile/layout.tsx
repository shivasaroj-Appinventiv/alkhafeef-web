import { auth } from "@/auth";
import Sidebar from "@/components/common/Sidebar";
import { redirect } from "next/navigation";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  // console.log(session);
  if (!session?.user) {
    redirect("/?login=1&callbackUrl=/profile/orders");
  }
  return (
    <section className="bg-[#f5f1e9] py-6 sm:py-8 lg:py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start lg:gap-6">
        <Sidebar user={session.user} />

        <main className="min-h-[calc(55vh)] min-w-0 rounded-3xl bg-white p-4 shadow-sm sm:p-6">
          {children}
        </main>
      </div>
    </section>
  );
}
