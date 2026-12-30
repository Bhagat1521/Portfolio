
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";
import { getProject, getRelatedProjects, PLACEHOLDER_DETAIL } from "../data/projects";
import { site } from "../data/site";
import txnImage from "../assets/txn.png";
import incImage from "../assets/inc.png";
import expImage from "../assets/exp.png";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      src: incImage,
      alt: "FinTrack income management screen",
    },
    {
      src: expImage,
      alt: "FinTrack expense management screen",
    },
    {
      src: txnImage,
      alt: "FinTrack transaction history screen",
    },
  ];

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <>
      <div className="gal">
        {images.map((image) => (
          <div className="pv a gallery-item" key={image.alt}>
            <button
              type="button"
              className="gallery-image-button"
              onClick={() => setSelectedImage(image)}
              aria-label={`View ${image.alt}`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </button>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            &times;
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedImage.src} alt={selectedImage.alt} />
          </div>
        </div>
      )}
    </>
  );
}

export default function ProjectCase() {
  const { slug } = useParams();
  const project = getProject(slug);

  usePageTitle(
    project ? `${project.title} — ${site.name}` : `Project — ${site.name}`
  );

  if (!project) {
    return (
      <section className="pg" id="case">
        <div className="wrap cs">
          <div className="pgh">
            <h2>Project not found</h2>
            <p className="missing">
              That case study isn’t in this portfolio yet.
            </p>
          </div>
          <Link className="btn g" to="/#projects">
            Back to projects
          </Link>
        </div>
      </section>
    );
  }

  const related = getRelatedProjects(project.slug);

  const sections = [
    {
      title: "Project overview",
      body: <p>{project.description}</p>,
    },
    {
      title: "Problem statement",
      body: <p>{project.problem || PLACEHOLDER_DETAIL}</p>,
    },
    {
      title: "Goals and requirements",
      body: project.goals?.length ? (
        <ul>
          {project.goals.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>{PLACEHOLDER_DETAIL}</p>
      ),
    },
    {
      title: "My role and responsibilities",
      body: <p>{project.role || PLACEHOLDER_DETAIL}</p>,
    },
    {
      title: "Technology stack",
      body: (
        <div className="tags">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      ),
    },
    {
      title: "Architecture overview",
      body: <p>{project.architecture || PLACEHOLDER_DETAIL}</p>,
    },
    {
      title: "Key features",
      body: project.features?.length ? (
        <ul>
          {project.features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>{PLACEHOLDER_DETAIL}</p>
      ),
    },
    {
      title: "Engineering challenges and solutions",
      body: project.challenges?.length ? (
        <div>
          {project.challenges.map((challenge, index) => (
            <div key={index}>
              <h4>{challenge.title}</h4>
              <p>{challenge.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>{PLACEHOLDER_DETAIL}</p>
      ),
    },
    ...(project.gallery
      ? [
          {
            title: "Screenshots and gallery",
            body: <Gallery />,
          },
        ]
      : []),
    {
      title: "Outcomes",
      body: <p>{project.outcomes || "No verified outcomes added yet."}</p>,
    },
    ...(related.length > 0
      ? [
          {
            title: "Related projects",
            body: (
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link to={`/projects/${item.slug}`}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
  ];

  return (
    <section className="pg" id="case">
      <div className="wrap cs">
        <div className="pgh">
          <span className="tagx">{project.label}</span>
          <h2>{project.title}</h2>
        </div>

        {sections.map((section) => (
          <div key={section.title}>
            <h3>{section.title}</h3>
            {section.body}
          </div>
        ))}

        <div className="cta">
          <Link className="btn g" to="/#projects">
            Back to projects
          </Link>
          <Link className="btn p" to="/#contact">
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
