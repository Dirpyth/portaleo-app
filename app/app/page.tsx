import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Application | Portaleo',
  description: "Découvrez l'application Portaleo.",
};

export default function AppPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-24">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          L&apos;application Portaleo
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Ceci est une page d&apos;exemple servie par Cloudflare Workers.
          Remplacez ce contenu par celui de votre choix.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/download"
            className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800"
          >

Télécharger
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-gray-300 px-6 py-3 hover:bg-gray-50"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </section>

      <section className="mt-20 grid gap-8 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold">Rapide</h2>
          <p className="mt-2 text-gray-600">
            Rendu statique, servi depuis le edge Cloudflare.
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold">Sécurisé</h2>
          <p className="mt-2 text-gray-600">
            Protégé par Cloudflare et son réseau mondial.
          </p>
        </div>

<div className="rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold">Évolutif</h2>
          <p className="mt-2 text-gray-600">
            Prêt à accueillir votre contenu et vos fonctionnalités.
          </p>
        </div>
      </section>
    </main>
  );
}
