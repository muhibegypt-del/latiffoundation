import { Mail, MapPin, Users, Heart } from 'lucide-react';
import { Reveal, Section } from './shared';
import { usePageTitle } from '../hooks/usePageTitle';

export function ContactPage() {
  usePageTitle('Contact Us');
  return (
    <main id="main-content" className="min-h-screen pt-32 md:pt-40 pb-24">
      <Section className="bg-white">
        <Reveal className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-light text-stone-900 mb-6 tracking-tight">
            Get in Touch
          </h1>
          <p className="text-xl text-stone-500 max-w-3xl mx-auto leading-relaxed">
            We welcome your questions, partnership inquiries, and volunteer interest. Let's work together to honor Abdul Latif's legacy.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          <div>
            <Reveal>
              <h2 className="text-3xl font-serif text-stone-900 mb-8">Connect With Us</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-900 flex items-center justify-center shrink-0">
                    <Mail size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-2">Email</h3>
                    <a
                      href="mailto:info@latiffoundation.org"
                      className="text-teal-900 hover:underline"
                    >
                      info@latiffoundation.org
                    </a>
                    <p className="text-sm text-stone-500 mt-1">We typically respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-900 flex items-center justify-center shrink-0">
                    <MapPin size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-2">Office</h3>
                    <p className="text-stone-600">
                      The Latif Foundation<br />
                      Abuja, Nigeria
                    </p>
                    <p className="text-sm text-stone-500 mt-1">In-person visits by appointment only</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-900 flex items-center justify-center shrink-0">
                    <Users size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-2">Volunteer Inquiries</h3>
                    <a
                      href="mailto:volunteer@latiffoundation.org"
                      className="text-teal-900 hover:underline"
                    >
                      volunteer@latiffoundation.org
                    </a>
                    <p className="text-sm text-stone-500 mt-1">Join our distribution teams or community programs</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-900 flex items-center justify-center shrink-0">
                    <Heart size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-2">Partnership Opportunities</h3>
                    <a
                      href="mailto:partnerships@latiffoundation.org"
                      className="text-teal-900 hover:underline"
                    >
                      partnerships@latiffoundation.org
                    </a>
                    <p className="text-sm text-stone-500 mt-1">Corporate partnerships, mosque collaborations, media</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={200}>
              <div className="bg-stone-50 p-8 rounded-lg border border-stone-200">
                <h3 className="text-2xl font-serif text-stone-900 mb-6">Frequently Asked</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-2">How can I volunteer?</h4>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Email volunteer@latiffoundation.org with your location, availability, and skills.
                      Opportunities include food distribution, community outreach, event support, and remote roles.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-2">Do you accept in-kind donations?</h4>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Currently, we accept monetary donations only to ensure efficient distribution and avoid
                      logistical challenges. This allows us to purchase locally and support community economies.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-2">How do I request assistance?</h4>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      If you or someone you know needs support in our active regions, contact info@latiffoundation.org
                      with details about the situation. We work through local partners to verify and respond to requests.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-2">Can my mosque partner with you?</h4>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Yes! We actively seek community partnerships. Email partnerships@latiffoundation.org with your
                      mosque location, capacity, and proposed collaboration model.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="bg-stone-50 py-20">
        <Reveal className="text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-serif text-stone-900 mb-6">Our Team</h2>
            <p className="text-stone-600 leading-loose mb-8">
              The Latif Foundation is led by a circle of Abdul Latif's closest friends and family, guided by
              <strong> Shaykh Mustafa Briggs</strong>. We operate with transparency, accountability, and a shared
              commitment to honoring his values of sincerity, dignity, and service.
            </p>
            <p className="text-sm text-stone-500">
              For leadership inquiries or board information, please email <a href="mailto:info@latiffoundation.org" className="text-teal-900 hover:underline">info@latiffoundation.org</a>
            </p>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
