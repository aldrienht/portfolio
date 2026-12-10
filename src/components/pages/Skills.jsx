import NavigationLinks from '../navigation_links';
import * as data from '../../services/data/data';

function Skills() {
  return (
    <div className="Skills">
      <NavigationLinks />

      <section className="resume-section p-3 p-lg-5 d-flex flex-column" id="skills">
        <div className="my-auto">
          <h2 className="mb-5">Skills</h2>

          <div className="subheading mb-3 orange">Programming Languages &amp; Tools</div>
          <ul className="list-inline list-icons">
            {data.SkillSets.map((skill, id) => (
              <li key={id} className="list-inline-item">
                <i className={skill.icon}></i>
              </li>
            ))}
          </ul>

          <div className="subheading mb-3 orange">Workflow</div>
          <ul className="fa-ul mb-0">
            {data.WorkFlows.map((item, id) => (
              <li key={id}>
                <i className="fa-li fa fa-check"></i>
                {item.work}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Skills;
