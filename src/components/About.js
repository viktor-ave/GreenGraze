import { useState } from 'react';
import './About.css';

const imageFormats = ['avif', 'webp', 'jpg', 'jpeg', 'png'];

const projects = [
  {
    title: 'Cross-Breeding For Resilient Herds',
    imageBase: 'crossbreed',
    fallback: '/crossbreed.jpg',
    text: 'The team pairs selected dairy and meat lines with hardy local breeds to improve fertility, milk consistency, disease tolerance, and feed efficiency. The goal is not show animals, but animals that serve Kenyan families well in real farm conditions.',
    details: ['Record-led pairing', 'Health tracking', 'Pasture-first feeding'],
  },
  {
    title: 'Reviving Indigenous Plants And Animals',
    imageBase: 'indigenous',
    fallback: '/indigenous.jpg',
    text: 'GreenGraze is rebuilding interest in indigenous vegetables, drought-aware crops, traditional poultry, and local livestock lines that have quietly survived for generations. These breeds and plants carry flavor, strength, and cultural memory.',
    details: ['Traditional vegetables', 'Local poultry lines', 'Seed saving'],
  },
  {
    title: 'Agricultural Knowledge And Awareness',
    imageBase: 'edu',
    fallback: '/edu.jpg',
    text: 'Through farm walks, student visits, market-day talks, and simple demos, the farm shares practical knowledge on soil care, seedlings, animal welfare, and small-space food production without making farming feel complicated.',
    details: ['Farm learning days', 'Youth outreach', 'Kitchen garden demos'],
  },
];

function imageOptions(imageBase, fallback) {
  return [
    ...imageFormats.map((format) => `/${imageBase}.${format}`),
    fallback,
  ];
}

function ProjectImage({ imageBase, fallback, alt }) {
  const [imageIndex, setImageIndex] = useState(0);
  const options = imageOptions(imageBase, fallback);

  return (
    <img
      src={options[imageIndex]}
      alt={alt}
      onError={() => {
        setImageIndex((currentIndex) =>
          Math.min(currentIndex + 1, options.length - 1)
        );
      }}
    />
  );
}

function About() {
  return (
    <section className="about-page" id="about">
      <div className="about-hero">
        <div className="about-hero-copy">
          <p className="about-eyebrow">About GreenGraze</p>
          <h1>Started small in Gatundu, grown with patient hands.</h1>
          <p>
            GreenGraze began on a modest family plot in Gatundu, Kiambu, where
            boyz X and boyz Y raised a few dairy animals, vegetables,
            and seedlings for neighbors who wanted food they could trust.
          </p>
          <p>
            What kept the farm moving was simple: learn from the soil, respect
            local farming wisdom, and improve one season at a time. That small
            plot slowly grew into a mixed farm known for fresh produce, careful
            livestock keeping, and open knowledge sharing.
          </p>
        </div>

        <div className="about-hero-media" aria-label="GreenGraze farm images">
          <img src="/small.jpg" alt="GreenGraze farm beginnings in Gatundu" />
          <img src="/slide_5.webp" alt="Fresh produce harvested at GreenGraze" />
        </div>
      </div>

      <div className="about-timeline" aria-label="GreenGraze growth highlights">
        <article>
          <span>2016</span>
          <p>First kitchen garden beds and two dairy animals in Gatundu.</p>
        </article>
        <article>
          <span>2019</span>
          <p>Seedling sales and fresh produce supply expanded to nearby homes.</p>
        </article>
        <article>
          <span>Today</span>
          <p>A mixed farm focused on better breeds, indigenous varieties, and education.</p>
        </article>
      </div>

      <div className="about-projects-header">
        <p className="about-eyebrow">Current Projects</p>
        <h2>Where the farm is putting serious energy.</h2>
        <p>
          These projects are the working heart of GreenGraze: practical,
          measurable, and built for Kenyan farms that need resilience as much as
          yield.
        </p>
      </div>

      <div className="about-projects" aria-label="GreenGraze farm projects">
        {projects.map((project) => (
          <article className="about-project" key={project.title}>
            <figure>
              <ProjectImage
                imageBase={project.imageBase}
                fallback={project.fallback}
                alt={`${project.title} at GreenGraze`}
              />
            </figure>
            <div className="about-project-copy">
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <div className="about-project-tags">
                {project.details.map((detail) => (
                  <span key={detail}>{detail}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="about-closing">
        <img src="/slide_3.webp" alt="GreenGraze field work and harvest" />
        <p>
          From Gatundu outward, GreenGraze is growing food, preserving local
          breeds and plants, and making agriculture feel close enough for
          everyone to learn from it.
        </p>
      </div>
    </section>
  );
}

export default About;
