import { motion, MotionConfig } from 'framer-motion';
import { FiSun, FiZap, FiSettings, FiBox } from 'react-icons/fi';

import heroSrc from '../../assets/CBAMHero.webp'; // TODO: replace with a solar plant photo
import SEO from '../../components/SEO';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const flow = [
  { icon: FiSun, title: 'Sunlight', text: 'Solar panels at our captive plant generate electricity.' },
  { icon: FiZap, title: '22 MW captive solar', text: 'Power produced for our own use.' },
  { icon: FiSettings, title: 'Manufacturing', text: 'Renewable power meets 30% of our energy needs.' },
  { icon: FiBox, title: 'Lower-carbon steel', text: 'Supporting a more responsible supply chain.' },
];

const benefits = [
  { title: 'For the climate', text: 'Every unit of solar power used reduces our reliance on conventional sources.' },
  { title: 'For our customers', text: 'A lower-carbon input helps buyers work towards their own sustainability goals.' },
  { title: 'For CBAM readiness', text: 'Cleaner operations, backed by emissions data, support buyers importing into Europe.' },
];

const Heading = ({ children }) => (
  <h2 className="text-[32px] md:text-[48px] font-bold text-center">
    {children}
    <span className="block w-40 h-0.5 bg-blue mx-auto mt-3" />
  </h2>
);

const Section = ({ children, className = '' }) => (
  <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={fadeUp}
    className={`py-14 lg:py-20 px-6 ${className}`}
  >
    <div className="max-w-6xl mx-auto">{children}</div>
  </motion.section>
);

const RenewableEnergy = () => (
  <MotionConfig reducedMotion="user">
    <SEO
      title="Renewable Energy | Renny Strips"
      description="Renny Strips' 22 MW captive solar plant meets 30% of its energy needs, supporting lower-carbon steel manufacturing."
      keywords="renewable energy, captive solar plant, green steel, low carbon steel"
      url="https://rennystrips.com/renewable-energy"
      image={heroSrc}
    />

    <div className="w-full overflow-x-hidden font-helvetica">
      {/* Hero */}
      <section className="relative h-[80vh] flex items-end">
        <img src={heroSrc} alt="Renny Strips sustainable manufacturing" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative px-6 md:px-10 pb-12 max-w-5xl text-white">
          <h1 className="text-4xl md:text-7xl font-bold">Steel, powered by the sun</h1>
          <p className="mt-4 text-lg md:text-2xl max-w-3xl">
            Our 22 MW captive solar plant brings renewable power into the way we make steel.
          </p>
        </div>
      </section>

      {/* Energy share: the page's centrepiece */}
      <Section className="bg-white">
        <Heading>Our energy mix</Heading>
        <p className="mt-6 text-center max-w-3xl mx-auto text-slate-600">
          Solar power from our captive plant meets 30% of our energy needs.
        </p>
        <svg
          viewBox="0 0 200 200"
          className="mt-10 mx-auto w-full max-w-sm"
          role="img"
          aria-label="Solar meets 30% of our energy needs"
        >
          {Array.from({ length: 10 }, (_, i) => (
            <line
              key={i}
              x1="100" y1="12" x2="100" y2="38"
              transform={`rotate(${i * 36 + 18} 100 100)`}
              strokeWidth="10"
              strokeLinecap="round"
              className={i < 3 ? 'stroke-green' : 'stroke-slate-200'}
            />
          ))}
          <circle cx="100" cy="100" r="48" className="fill-green" />
          <text x="100" y="103" textAnchor="middle" className="fill-white font-bold text-[30px]">30%</text>
          <text x="100" y="122" textAnchor="middle" className="fill-white text-[13px]">solar</text>
        </svg>
        <p className="mt-4 text-center text-sm text-slate-500">
          Each ray stands for 10% of our energy needs.
        </p>
      </Section>

      {/* Flow: a real sequence, so shown as one */}
      <Section className="bg-gray-100">
        <Heading>From sunlight to steel</Heading>
        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {flow.map(({ icon: Icon, title, text }) => (
            <li key={title} className="border-t-2 border-green pt-5">
              <Icon size={32} className="text-green" />
              <h3 className="mt-3 text-xl font-bold text-slate-800">{title}</h3>
              <p className="mt-2 text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Benefits */}
      <Section className="bg-white">
        <Heading>Why it matters</Heading>
        <dl className="mt-10 divide-y divide-slate-200">
          {benefits.map(({ title, text }) => (
            <div key={title} className="py-6 grid md:grid-cols-[1fr_2fr] gap-2">
              <dt className="text-xl font-bold text-blue-900">{title}</dt>
              <dd className="text-slate-600 md:text-lg">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Call to action */}
      <Section className="bg-blue-950 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Looking for lower-carbon steel?</h2>
        <p className="mt-3 text-blue-100">Talk to us about our products and emissions data.</p>
        <a href="/contact-us" className="inline-block mt-6 px-8 py-3 rounded-xl bg-green text-white font-semibold">
          Contact us
        </a>
      </Section>
    </div>
  </MotionConfig>
);

export default RenewableEnergy;