import documents from './assets/learn/documents.jpg';
import finance from './assets/learn/finance.jpg';
import './home-learn.css';

const workflows = [
  { href: '/learn/blog', title: 'Blogs', category: 'Insights', question: 'Ideas for better AI decisions.', body: 'Explore perspectives on AI opportunities, evidence, implementation and governance.', image: documents },
  { href: '/learn/case-studies', title: 'Case studies', category: 'Workflows', question: 'Explore AI in the context of real work.', body: 'Review illustrative workflow patterns and the questions to ask before moving forward.', image: finance },
];

export default function HomeLearn({ overview = false }) {
  const Heading = overview ? 'h1' : 'h2';
  return <section className="section home-learn" id="cases" aria-labelledby="home-learn-title">
    <div className="container">
      <div className="home-learn-heading reveal">
        <Heading id="home-learn-title">learn more</Heading>
      </div>
      <div className="home-learn-grid">{workflows.map((item) => <article className="home-learn-card reveal" key={item.href}>
        <a className="home-learn-image" href={item.href} aria-label={`Explore ${item.title}`}>
          <img src={item.image} alt="" loading="lazy" width="900" height="600" />
          <div className="home-learn-content">
            <h3>{item.title}<span aria-hidden="true">↗</span></h3>
          </div>
        </a>
      </article>)}</div>
    </div>
  </section>;
}
