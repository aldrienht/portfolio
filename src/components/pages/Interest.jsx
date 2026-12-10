import NavigationLinks from '../navigation_links';
import * as data from '../../services/data/data';

function Interest() {
  return (
    <div className="Interest">
      <NavigationLinks />

      <section className="resume-section p-3 p-lg-5 d-flex flex-column" id="interests">
        <div className="my-auto">
          <h2 className="mb-5">Interests</h2>
          {data.Interests}
        </div>
      </section>
    </div>
  );
}

export default Interest;
