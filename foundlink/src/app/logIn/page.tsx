
import SignInForm from "../../components/logIn";
import { LogIn } from "lucide-react";

export default function LogInPage() {

  return (

    <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-12 text-white">

      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">

        {/* Page Heading */}
        <div className="mb-8 text-center">

          <h1 className="mb-5 text-3xl font-black">
            Found<span className="text-emerald-400">Link</span> LK
          </h1>

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10">

            <LogIn className="h-8 w-8 text-emerald-400" />

          </div>

          <h2 className="text-2xl font-bold">
            Welcome Back
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Log in to your FoundLink LK account.
          </p>

        </div>

        <SignInForm />

      </div>

    </section>
  );
}
