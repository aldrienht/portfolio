import NavigationLinks from '../navigation_links';
import * as data from '../../services/data/data';

function About() {
  return (
    <div className="About">
      <NavigationLinks />

      <section className="resume-section p-3 p-lg-5 d-flex d-column" id="about">
        <div className="my-auto">
          <h1 className="mb-0">
            {data.BasicInfo.firstName}
            <span className="text-primary">&nbsp;{data.BasicInfo.lastName}</span>
          </h1>
          <div className="subheading mb-5 no-transform">
            {data.BasicInfo.address}
            <a href={`mailto:${data.BasicInfo.email}`}> · {data.BasicInfo.email}</a>
          </div>
          <p className="mb-5">{data.professionalOverview}</p>

          <div className="subheading mb-3">Developer Qualities</div>
          <ul className="fa-ul mb-0">
            {data.PersonalQualities.map((quality, id) => (
              <li key={id}>
                <i className="fa-li fa fa-check"></i>
                {quality.description}
              </li>
            ))}
          </ul>

          <ul className="list-inline list-social-icons mb-0 public_profile">
            {data.PublicProfileLinks.map((profile, id) => (
              <li key={id} className="list-inline-item">
                <a href={profile.url} target="_blank" rel="noopener noreferrer">
                  <span className="fa-stack fa-lg">
                    <i className="fa fa-circle fa-stack-2x"></i>
                    <i className={profile.icon}></i>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default About;
