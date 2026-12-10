import NavigationLinks from '../navigation_links';

function NotFound() {
  return (
    <div className="NotFound">
      <NavigationLinks />

      <section className="resume-section p-3 p-lg-5 d-flex flex-column" id="not-found">
        <div className="my-auto">
          <div className="bg-404">404</div>
          <div className="text-404">Page Not Found!!!</div>
        </div>
      </section>
    </div>
  );
}

export default NotFound;
