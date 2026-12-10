import NavigationLinks from '../navigation_links';
import * as data from '../../services/data/data';

function Education() {
  return (
    <div className="Education">
      <NavigationLinks />

      <section className="resume-section p-3 p-lg-5 d-flex flex-column" id="education">
        <div className="my-auto">
          <h2 className="mb-5">Education Background</h2>

          <div>
            {data.Education.map((item, id) => (
              <div key={id} className="resume-item d-flex flex-column flex-md-row mb-5">
                <div className="resume-content mr-auto">
                  <h3 className="mb-0">{item.school}</h3>
                  <div className="subheading mb-3 orange">{item.course}</div>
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

export default Education;
