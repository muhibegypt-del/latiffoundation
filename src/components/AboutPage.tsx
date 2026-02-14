import { Reveal, Section, ZelligeSeparator } from './shared';
import { BlurImage } from './BlurImage';

export const AboutPage = () => (
  <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24">
    <Section className="bg-white/50 backdrop-blur-sm relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-3">
          <Reveal>
            <h2 className="text-[10px] font-bold tracking-[0.25em] uppercase text-stone-400 mb-6 flex items-center gap-4">
              Who We Are
              <span className="h-px w-8 bg-stone-200"></span>
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-9">
          <Reveal stagger={150}>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-stone-900 mb-12 leading-tight tracking-tight">
              Our beloved brother Abdul Latif Ayodele taught us the true meaning of sincerity through his daily life.
            </h3>
          </Reveal>
          <Reveal delay={200}>
            <BlurImage
              src="/gemini_generated_image_s4c484s4c484s4c4_(1).png"
              alt="In memory of Abdul Latif Ayodele"
              className="mb-12 rounded-lg"
              imgClassName="w-full h-auto object-cover"
            />
          </Reveal>
          <Reveal delay={300} stagger={120}>
            <p className="text-stone-600 leading-loose text-lg font-light max-w-4xl mb-8">
              He was a pure-hearted soul who loved serving others and believed in the power of lifting people up as he climbed. Although he has passed, a circle of his closest friends led by Shaykh Mustafa Briggs has committed to keeping his values alive.
            </p>
            <p className="text-stone-600 leading-loose text-lg font-light max-w-4xl mb-8">
              We established The Latif Foundation as an ongoing sadaqah jariyah to carry forward the good he intended to do. We focus on impactful interventions in education, healthcare access, and community development across Africa. Our work continues throughout the year with sustainable projects that run during Ramadan, Eid, and beyond.
            </p>
            <p className="text-stone-600 leading-loose text-lg font-light max-w-4xl mb-8">
              We operate as a grassroots foundation to ensure your donations reach those in need with complete transparency and minimal overheads. Our approach prioritizes the dignity of those we serve by building genuine partnerships. Every project stands as a tribute to the memory of our dearest brother.
            </p>
            <ZelligeSeparator />
          </Reveal>
        </div>
      </div>
    </Section>
  </main>
);
