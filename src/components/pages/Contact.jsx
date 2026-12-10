import NavigationLinks from '../navigation_links';
import * as data from '../../services/data/data';

function Contact() {
  return (
    <div className="Contact">
      <NavigationLinks />

      <section className="resume-section p-3 p-lg-5 d-flex flex-column" id="contact">
        <div className="my-auto">
          <h2 className="mb-5">Contact Me</h2>

          <div className="mb-3">
            If you find my skills and work experiences appropriate to your job openings, please feel
            free to contact me using the following:
          </div>
          <br />
          <ul className="fa-ul mb-0 contact_ways">
            {data.ContactWays.map((item, id) => (
              <li key={id}>
                <i className={item.icon}></i>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Contact;
