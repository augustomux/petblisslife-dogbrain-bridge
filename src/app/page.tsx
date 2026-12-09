import type { ReactNode } from "react";
import { Suspense } from "react";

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

function Disclosure({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs md:text-sm text-gray-500 max-w-2xl mx-auto ${className}`}>
      Affiliate Disclosure: This page uses affiliate links. I may earn a
      commission at no extra cost to you. Honest promotion only.
    </p>
  );
}

// HopLink destination — DO NOT change the affiliate URL or ID.
const AFFILIATE_URL =
  process.env.AFFILIATE_URL ||
  "https://www.braintraining4dogs.com/get-btfd/?hop=augustomux&hopId=7a68d5d4-6e4f-462b-8b2b-cc2fffbdd942";

// Reads ?gclid= inside a <Suspense> boundary, which is the cacheComponents-
// compatible way to use searchParams: the static page prerenders and the
// CTA href streams in with the click ID attached when present.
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
    ? `${AFFILIATE_URL}${AFFILIATE_URL.includes("?") ? "&" : "?"}gclid=${encodeURIComponent(gclid)}`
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

export default function HomePage({
  searchParams,
}: {
  searchParams?: Promise<{ gclid?: string | string[] }>;
}) {

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* ===================== HERO ===================== */}
      <section className="flex-1 flex flex-col justify-center text-center py-12 px-4 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-gray-900 mb-6">
            Train your dog in 15-minute daily sessions, without force
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-6 max-w-3xl mx-auto leading-relaxed">
            If your dog barks at every sound, pulls on the leash, jumps on
            visitors, or gets anxious when you leave, you are not alone — and
            you do not need to shout, punish, or spend hours training to see
            a change.
          </p>
          <p className="text-base md:text-lg text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Brain Training for Dogs is a self-paced online course built around
            short brain games. Instead of long obedience drills, you play for
            about 15 minutes a day. A tired brain is a calmer dog: when a dog
            has to think, focus, and solve a small problem, that focus often
            carries over into everyday behaviour.
          </p>

          <div className="mb-4">
            <CtaWithGclid searchParams={searchParams}>
              See the full course — $67 one-time
            </CtaWithGclid>
          </div>
          <Disclosure className="mb-8" />
          <p className="text-sm text-gray-500 max-w-3xl mx-auto">
            This page explains what the course is, what is inside, who it
            suits, and what it does not do, so you can decide before you click
            through to the official course page.
          </p>
        </div>
      </section>

      {/* ===================== VIDEO DEMO ===================== */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center text-gray-900">
            Watch the demo first
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-8 text-center max-w-2xl mx-auto leading-relaxed">
            Watch how the trainer guides the dog step by step, with food
            rewards and a calm voice, instead of corrections. Notice the
            dog&apos;s focus: it is watching, waiting, and thinking before it
            acts. That is the skill the games are designed to build, one small
            level at a time.
          </p>
          <div className="relative w-full aspect-video max-w-3xl mx-auto rounded-xl overflow-hidden shadow-xl bg-gray-100">
            <iframe
              src="https://www.youtube.com/embed/gm2lw8wCpkw?rel=0"
              title="Brain Training for Dogs - Demo"
              className="absolute inset-0 w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          <p className="text-sm text-gray-500 text-center mt-4">
            Watch how simple brain games transform behavior — no force, just
            fun.
          </p>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section
        id="how-it-works"
        className="py-12 md:py-16 bg-gray-50 border-t border-gray-100"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-center text-gray-900">
            How it works: 3 steps
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-10 text-center max-w-2xl mx-auto leading-relaxed">
            No special equipment is needed. Most games use things you already
            have at home, such as treats, a towel, a box, or a muffin tray.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-left">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg md:text-xl font-semibold mb-3 text-green-600">
                1. Choose a game
              </h3>
              <p className="text-sm md:text-base text-gray-600">
                Start at level 1, even if your dog already knows basic
                commands. Each game has a clear goal and a short explanation.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg md:text-xl font-semibold mb-3 text-green-600">
                2. Play for 15 minutes
              </h3>
              <p className="text-sm md:text-base text-gray-600">
                Use small treats, a quiet space, and short sessions. Stop
                while your dog is still interested, not after it gets
                frustrated.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg md:text-xl font-semibold mb-3 text-green-600">
                3. Repeat and level up
              </h3>
              <p className="text-sm md:text-base text-gray-600">
                When your dog can do a game calmly, move to the next level.
                There are 7 levels in total, so the challenge grows with your
                dog.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WHAT'S INSIDE ===================== */}
      <section
        id="whats-inside"
        className="py-12 md:py-16 bg-white border-t border-gray-100"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-center text-gray-900">
            What&apos;s inside
          </h2>
          <ul className="space-y-4 text-base md:text-lg text-gray-700 max-w-2xl mx-auto list-disc pl-6">
            <li>
              <strong>21+ brain games in 7 levels</strong>, from easy focus
              games to more advanced problem-solving
            </li>
            <li>
              <strong>Obedience lessons</strong> covering the basics most
              owners need: attention, stay, recall, and impulse control
            </li>
            <li>
              <strong>A puppy section</strong> for owners starting with a
              young dog
            </li>
            <li>
              <strong>Bonus course: Behavior Training for Dogs</strong>,
              included with the main course
            </li>
            <li>
              <strong>Written guides and video demonstrations</strong> for
              each game, so you can watch and then try it yourself
            </li>
            <li>
              <strong>Support and a member area</strong> where you can ask
              questions as you work through the levels
            </li>
          </ul>
          <p className="text-base md:text-lg text-gray-600 mt-8 text-center max-w-2xl mx-auto leading-relaxed">
            The course is created by Adrienne Farricelli, CPDT-KA, a certified
            professional dog trainer. It is delivered online, so you can start
            right away and go at your own pace.
          </p>
        </div>
      </section>

      {/* ===================== WHO IT'S FOR ===================== */}
      <section className="py-12 md:py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-10 text-center text-gray-900">
            Who it&apos;s for — and who it&apos;s NOT for
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              <h3 className="text-lg md:text-xl font-semibold mb-4 text-green-600">
                This is a good fit if you:
              </h3>
              <ul className="space-y-3 text-sm md:text-base text-gray-600 list-disc pl-5">
                <li>
                  Have a dog that barks, pulls, jumps, or gets bored and
                  destructive at home
                </li>
                <li>
                  Are a beginner and want clear, step-by-step instructions
                </li>
                <li>
                  Have a puppy or an adult dog and can spare 15 minutes a day
                </li>
                <li>Prefer reward-based, force-free training</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              <h3 className="text-lg md:text-xl font-semibold mb-4 text-gray-900">
                This is probably NOT for you if you:
              </h3>
              <ul className="space-y-3 text-sm md:text-base text-gray-600 list-disc pl-5">
                <li>
                  Want live, one-on-one coaching with a trainer watching your
                  dog
                </li>
                <li>
                  Want an instant fix — behaviour change takes repetition, and
                  results vary by dog and consistency
                </li>
                <li>
                  Do not want to use food rewards as part of training
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== PROS AND CONS ===================== */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-10 text-center text-gray-900">
            Honest pros and cons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-gray-50 rounded-xl p-6 md:p-8">
              <h3 className="text-lg md:text-xl font-semibold mb-4 text-green-600">
                Pros
              </h3>
              <ol className="space-y-3 text-sm md:text-base text-gray-600 list-decimal pl-5">
                <li>
                  Short, clear sessions — 15 minutes a day fits a busy
                  routine.
                </li>
                <li>
                  Force-free and reward-based, with no punishment-based
                  methods.
                </li>
                <li>
                  Structured progression — 7 levels give you a clear next
                  step instead of random tips.
                </li>
                <li>
                  Includes a puppy section and a bonus behaviour course.
                </li>
              </ol>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 md:p-8">
              <h3 className="text-lg md:text-xl font-semibold mb-4 text-gray-900">
                Cons
              </h3>
              <ol className="space-y-3 text-sm md:text-base text-gray-600 list-decimal pl-5">
                <li>
                  It is self-paced, so you need to stay consistent on your
                  own — nobody will chase you to practise.
                </li>
                <li>
                  Results are not instant. Many owners report changes in 2–3
                  weeks, but results vary by dog and consistency.
                </li>
                <li>
                  It is an online course, not live coaching, so you will not
                  get real-time feedback on your timing.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== PRICE & GUARANTEE ===================== */}
      <section
        id="price"
        className="py-12 md:py-16 bg-gray-50 border-t border-gray-100"
      >
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-gray-900">
            Price and guarantee
          </h2>
          <p className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">
            Brain Training for Dogs — $67 one-time
          </p>
          <p className="text-base md:text-lg text-gray-500 mb-6">
            Regular price shown as $127
          </p>
          <p className="text-base md:text-lg text-gray-600 mb-4 leading-relaxed">
            What is included: the full course with 21+ games in 7 levels,
            obedience lessons, the puppy section, and the bonus Behavior
            Training for Dogs course.
          </p>
          <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
            It comes with a <strong>60-day money-back guarantee through
            ClickBank</strong>. If you try it and it is not for you, you can
            request a refund through ClickBank within 60 days of purchase.
          </p>
          <div className="mb-4">
            <CtaWithGclid searchParams={searchParams}>
              See the full course — $67 one-time
            </CtaWithGclid>
          </div>
          <Disclosure className="mb-4" />
          <p className="text-sm text-gray-500">
            Please check the price on the official page before you buy —
            prices can change. Clicking the button above takes you to the
            official course page.
          </p>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section
        id="faq"
        className="py-12 md:py-16 bg-white border-t border-gray-100"
      >
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-10 text-center text-gray-900">
            Frequently asked questions
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                Does it work for puppies?
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Yes. There is a dedicated puppy section, and the early games
                focus on attention and calm behaviour. Start with short
                sessions and keep them fun.
              </p>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                Does it work for older dogs?
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Yes. The games are not about running or jumping — they are
                about thinking. Older dogs can do most of the games at their
                own pace, as long as they are healthy enough for gentle play.
                If your dog has a health condition, check with your vet first.
              </p>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                What about aggressive dogs?
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                This course is not a replacement for professional help with
                serious aggression, biting, or fear-based behaviour. The games
                can help with focus and impulse control, but if your dog has
                bitten someone or you feel unsafe, work with a qualified
                behaviour professional in person first.
              </p>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                How long does it take to see changes?
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Many owners report changes in 2–3 weeks, but results vary by
                dog and consistency. Small improvements — better attention, a
                calmer settle — often show up before the bigger behaviours
                change.
              </p>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                Is it really force-free?
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Yes. The method is positive and reward-based. It uses treats,
                praise, and play to teach the dog what to do, instead of
                punishing what it does wrong.
              </p>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900">
                How does the refund work?
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                The course is sold through ClickBank and comes with a 60-day
                money-back guarantee. If you are not happy with it, contact
                ClickBank support within 60 days of your purchase to request a
                refund.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FINAL VERDICT ===================== */}
      <section className="py-12 md:py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-gray-900">
            Final verdict
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
            Brain Training for Dogs is a practical, affordable option if you
            want a clear structure and short daily sessions, and you are
            willing to practise consistently for a few weeks. It will not
            replace a live trainer for serious behaviour problems, and it will
            not fix everything overnight — but for barking, pulling, jumping,
            and boredom, the game-based approach gives most owners a realistic
            way to start.
          </p>
          <div className="mb-4">
            <CtaWithGclid searchParams={searchParams}>
              See the full course — $67 one-time
            </CtaWithGclid>
          </div>
          <Disclosure />
        </div>
      </section>

      {/* ===================== ABOUT / CONTACT ===================== */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
            About Pet Bliss Life
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed">
            Pet Bliss Life shares honest reviews of dog training resources we
            have researched, to help owners choose what fits their dog and
            their routine.
          </p>
          <p className="text-base md:text-lg text-gray-600">
            Questions about access, payment, or a refund go to the
            course&apos;s support team or ClickBank support. Pet Bliss Life
            does not provide buyer support by email.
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
