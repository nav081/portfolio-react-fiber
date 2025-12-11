// src/pages/About.jsx
import AnchorNav from '../components/AnchorNav';
import Section from '../components/Section';
import Prose from '../components/Prose';
import Divider from '../components/Divider';
import '../styles/theme.css';
import '../styles/prose.css';

export default function About() {
  return (
    <main>
      <AnchorNav />

      <Section id="who" title="Who the hell am I?">
        <Prose>
          <p>On paper, life looks perfect—career, money, recognition. But pressure replaces freedom, exhaustion replaces excitement.</p>
          <p>That quiet voice asking “is this all there is?” isn’t a flaw—it’s a signal. My story is about rebuilding when success alone isn’t enough.</p>
        </Prose>
      </Section>

      <Divider />

      <Section id="origins" title="When dreams start small">
        <Prose>
          <p>I grew up in post-communist Poland where ambition was risky and opportunity scarce. Tennis became my escape—and identity.</p>
          <p>At eighteen I was traveling the world on the WTA tour. Without backing, the dream collapsed. I had to ask: who am I without the game?</p>
        </Prose>
      </Section>

      <Divider />

      <Section id="education" title="From nowhere to Berkeley">
        <Prose>
          <p>Community college in Kansas. Baylor. A scholarship to UC Berkeley. First in my family to graduate—honors.</p>
          <p>It wasn’t about the degree. It was proof: reinvention is possible, even on broken ground.</p>
        </Prose>
      </Section>

      <Divider />

      <Section id="banking" title="Prestige, basements, and better lessons">
        <Prose>
          <p>Investment banking in London: prestige, power, 100-hour weeks. It looked like success, but the question grew louder.</p>
          <p>I opened a restaurant. Traded boardrooms for basements. Closed it—broke and exhausted. Later, venture capital thrived—until COVID collapsed our fund.</p>
          <p>Success without purpose is a prison. Failure teaches better.</p>
        </Prose>
      </Section>

      <Divider />

      <Section id="coaching" title="Why coaching? Because nobody wins alone">
        <Prose>
          <p>Athletes have coaches. Executives and founders need them too. Coaching isn’t damage control—it’s clarity, performance, courage.</p>
          <p>I coach from fire—from deals that fell apart, businesses that closed, and rebuilding until clarity came.</p>
        </Prose>
      </Section>

      <Divider />

      <Section id="continue" title="Continue">
        <Prose>
          <p>Today I work with founders, executives, and high achievers who look successful on paper—but want more. Not more noise. More truth.</p>
          <p>If you’re ready to reinvent, rebuild, or simply find what’s next, let’s have the conversation.</p>
        </Prose>
      </Section>
    </main>
  );
}