import SignUpForm from "../../components/signUp";

export default function SignUpPage() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-12 text-white">

      <div className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">

        <div className="mb-8 text-center">

          <h1 className="mb-3 text-3xl font-black">
            Found<span className="text-emerald-400">Link</span> LK
          </h1>

          <h2 className="text-2xl font-bold">
            Create an Account
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Join our lost and found community.
          </p>

        </div>

        <SignUpForm />

      </div>

    </section>
  );
}