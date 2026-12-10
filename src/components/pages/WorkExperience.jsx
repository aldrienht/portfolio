import NavigationLinks from '../navigation_links';
import * as data from '../../services/data/data';

function WorkExperience() {
  return (
    <div className="WorkExperience">
      <NavigationLinks />

      <section className="resume-section p-3 p-lg-5 d-flex flex-column" id="experience">
        <div className="my-auto">
          <h2 className="mb-5">Work Experiences</h2>

          <div>
            {data.WorkExperiences.map((item, id) => (
              <div key={id} className="work_experience resume-item d-flex flex-column flex-md-row mb-5">
                <div className="resume-content mr-auto">
                  <h3 className="mb-0 orange">{item.position}</h3>
                  <div className="subheading mb-3 no-transform">
                    {item.company}
                    {item.website && (
                      <>
                        <br />
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="web_url"
                        >
                          {item.website}
                        </a>
                      </>
                    )}
                  </div>
                  <div className="subheading no-transform">{item.location}</div>
                  {item.description && <p>{item.description}</p>}
                </div>
                <div className="resume-date text-md-right">
                  <span className="text-default">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default WorkExperience;
