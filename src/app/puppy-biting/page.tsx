import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Puppy Biting Your Hands? 3 Calm Steps That Help | Pet Bliss Life",
  description:
    "Why puppies bite hands, 3 reward-based steps to try today, what not to do, and an honest look at a 15-minute-a-day brain games course.",
};

const CTA_CLASS =
  "inline-block bg-green-600 text-white font-bold py-5 px-12 rounded-full text-xl md:text-2xl hover:bg-green-700 transition-all duration-200 shadow-xl hover:shadow-2xl focus:ring-4 focus:ring-green-500/30 focus:ring-offset-2 focus:ring-offset-white";

function CtaButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={CTA_CLASS}
      target="_blank"
      rel="noopener noreferrer sponsored"
    >
      {children}
    </a>
  );
}

// HopLink destination — DO NOT change the affiliate URL or ID.
// tid=puppybiting ties sales from this page to the Puppy Biting ad group.
const AFFILIATE_URL = `${
  process.env.AFFILIATE_URL ||
  "https://www.braintraining4dogs.com/get-btfd/?hop=augustomux&hopId=7a68d5d4-6e4f-462b-8b2b-cc2fffbdd942"
}&tid=puppybiting`;

// Reads ?gclid= inside a <Suspense> boundary, same pattern as the home page:
// the static page prerenders and the CTA href streams in with the click ID
// attached when present.
async function DynamicCta({
  searchParams,
  children,
}: {
  searchParams?: Promise<{ gclid?: string | string[] }>;
  children: ReactNode;
}) {
  const params = (await searchParams) ?? {};
  const gclidRaw = params.gclid;
  const gclid = Array.isArray(gclidRaw) ? gclidRaw[0] : gclidRaw;
  const ctaUrl = gclid
    ? `${AFFILIATE_URL}&gclid=${encodeURIComponent(gclid)}`
    : AFFILIATE_URL;
  return <CtaButton href={ctaUrl}>{children}</CtaButton>;
}

function CtaWithGclid({
  searchParams,
  children,
}: {
  searchParams?: Promise<{ gclid?: string | string[] }>;
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={<CtaButton href={AFFILIATE_URL}>{children}</CtaButton>}
    >
      <DynamicCta searchParams={searchParams}>{children}</DynamicCta>
    </Suspense>
  );
}

export default function PuppyBitingPage({
  searchParams,
}: {
  searchParams?: Promise<{ gclid?: string | string[] }>;
}) {
  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* ===================== HERO ===================== */}
      <section className="py-12 px-4 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900 mb-6">
            Puppy Biting Your Hands? Start Here.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            If your puppy treats your hands, sleeves and ankles like chew
            toys, you are not doing anything unusual — and neither is your
            puppy. Mouthing is how puppies explore the world and play with
            their littermates. The goal is not to punish the biting away. It
            is to teach your puppy, calmly and consistently, what{" "}
            <em>is</em> OK to bite, and that calm behavior gets rewarded.
          </p>
        </div>
      </section>

      {/* ===================== 3 STEPS ===================== */}
      <section className="py-12 md:py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-900">
            First, 3 things to try today
          </h2>
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-green-600">
                1. Redirect before it escalates
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Keep a chew toy within reach. The moment teeth head for your
                hand, offer the toy instead and praise your puppy for taking
                it. You are not rewarding biting — you are showing the right
                target.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-green-600">
                2. Pause the fun, briefly
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                If biting gets hard or frantic, calmly stop play for 20–30
                seconds: stand up, turn away, no scolding. Puppies learn
                fast that gentle play keeps the game going and hard biting
                ends it.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-green-600">
                3. Reward the calm moments
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                When your puppy settles, chews the right thing, or licks
                instead of nips, mark it with praise or a small treat. Most
                owners only react to the biting; rewarding calm is what
                actually builds the new habit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WHAT MAKES IT WORSE ===================== */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
            What usually makes it worse
          </h2>
          <ul className="space-y-3 text-base md:text-lg text-gray-600 list-disc pl-6 leading-relaxed">
            <li>
              Shouting, pushing the puppy away, or holding the muzzle shut —
              to a puppy, this often reads as more play, or as a threat.
            </li>
            <li>Rough hand-play that teaches &quot;hands are toys.&quot;</li>
            <li>
              Expecting a young puppy to have adult self-control. Tired,
              overstimulated puppies bite more; naps and a predictable
              routine help more than corrections.
            </li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-6 text-gray-900">
            When to get a professional involved
          </h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed">
            This page is general information, not a substitute for a
            qualified trainer or vet. Get in-person help promptly if biting
            breaks skin repeatedly, comes with growling, stiffening or
            guarding, or if you feel unsafe. Serious aggression needs
            hands-on assessment.
          </p>
        </div>
      </section>

      {/* ===================== BRAIN GAMES + COURSE ===================== */}
      <section className="py-12 md:py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
            Why brain games help with biting
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
            A lot of puppy biting is boredom and unspent energy looking for
            an outlet. Short, structured games that make your puppy think —
            sniffing, problem-solving, learning to settle on cue — tend to
            produce a calmer puppy than simply tiring them out physically.
            That is the idea behind <strong>Brain Training for Dogs</strong>,
            an online course by CPDT-KA trainer Adrienne Farricelli: 21
            brain games across 7 levels, a dedicated puppy section, and short
            daily sessions of about 15 minutes, all reward-based and
            force-free.
          </p>

          <h3 className="text-lg md:text-xl font-semibold mb-4 text-gray-900">
            Honest pros and cons
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-semibold mb-3 text-green-600">Pros</h4>
              <ul className="space-y-2 text-sm md:text-base text-gray-600 list-disc pl-5">
                <li>Structured progression instead of random tips</li>
                <li>Puppy-specific section</li>
                <li>Force-free methods</li>
                <li>One-time price</li>
                <li>60-day money-back guarantee</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-semibold mb-3 text-gray-900">Cons</h4>
              <ul className="space-y-2 text-sm md:text-base text-gray-600 list-disc pl-5">
                <li>
                  It is a self-paced online course, so consistency is on you
                </li>
                <li>
                  It will not replace a professional for serious aggression
                </li>
                <li>
                  Results depend on daily practice, not on watching videos
                  once
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <p className="text-base md:text-lg text-gray-600 mb-6">
              <strong>Price:</strong> $67 one-time (listed at $127), with a
              60-day money-back guarantee through ClickBank.
            </p>
            <div className="mb-4">
              <CtaWithGclid searchParams={searchParams}>
                See the full course — $67 one-time
              </CtaWithGclid>
            </div>
            <p className="text-sm text-gray-500">
              Clicking the button above takes you to the official course
              page.
            </p>
          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-gray-900">
            Frequently asked questions
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                How long does puppy biting normally last?
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Mouthing is most intense in the first months and usually
                eases as adult teeth come in and your puppy learns bite
                inhibition — provided everyone in the house responds the
                same calm way.
              </p>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                Should I yelp like a littermate?
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                It works for some puppies and winds others up. If yelping
                makes your puppy more excited, drop it and use the
                pause-and-redirect steps above instead.
              </p>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                Is this course only about biting?
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                No. It covers obedience, barking, leash pulling and more,
                with a puppy section. If biting is your only issue, the free
                steps above may be enough to start.
              </p>
            </div>
          </div>
          <p className="text-xs md:text-sm text-gray-500 mt-12 leading-relaxed">
            <em>
              Affiliate disclosure: Pet Bliss Life may earn a commission if
              you buy through links on this page, at no extra cost to you.
              This site does not provide buyer support; support is provided
              by the course vendor and ClickBank.
            </em>
          </p>
        </div>
      </section>

      {/* ===================== FOOTER / LEGAL ===================== */}
      <footer className="py-10 bg-black">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center text-sm md:text-base text-gray-300">
          <p className="mb-3">
            &copy; 2026 Brain Training for Dogs Review. Independent
            assessment. Not affiliated with course creator.
          </p>
          <p>
            <a
              href="/privacy"
              className="hover:text-green-400 transition-colors mr-3 md:mr-4"
            >
              Privacy Policy
            </a>
            <span className="text-gray-600 mx-2">|</span>
            <a
              href="/terms"
              className="hover:text-green-400 transition-colors ml-3 md:ml-4"
            >
              Terms of Use
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
