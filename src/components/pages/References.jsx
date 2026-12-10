import NavigationLinks from '../navigation_links';
import * as data from '../../services/data/data';

function References() {
  return (
    <div className="References">
      <NavigationLinks />

      <section className="resume-section p-3 p-lg-5 d-flex flex-column" id="references">
        <div className="my-auto">
          <h2 className="mb-5">References</h2>

          <div>
            {data.References.map((item, id) => (
              <div key={id} className="references resume-item d-flex flex-column flex-md-row mb-7">
                <div className="resume-content mr-auto">
                  <h3 className="mb-0 orange">{item.name}</h3>
                  <div className="subheading mb-3 no-transform">{item.company}</div>
                  <div className="subheading text-primary">{item.position}</div>
                  <p>{item.contact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default References;
