import { pageRoutes } from "../routes/PageRoutes";
import { useLocation, useNavigate } from "react-router";

const Footer = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <footer className="py-6 bg-black-olive text-white sm:pt-10 sm:pb-8">
      <div className="container mx-auto flex flex-col sm:gap-y-8 gap-y-6">
        <div className="flex flex-col gap-10 sm:gap-8 sm:flex-row">
          <div className="">
            <div className="">
              <div className="">
                <a onClick={() => navigate(pageRoutes.dashboard)}>
                  <img loading="lazy" src="assets/img/logo/logo.png" alt="" />
                </a>
              </div>

              <p className="mb-0 text-white">
                Specialiserade på hudvård och estetiska behandlingar, erbjuder vi säkra och effektiva lösningar för att framhäva din naturliga skönhet.
              </p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
            <div className="ct_footer_links">
              <h4 className="text-white">Snabblänkar</h4>
              <ul>
                <li>
                  <a
                    className={`ct_cursor_pointer ${pathname == pageRoutes?.dashboard ? "active" : ""
                      }`}
                    onClick={() => navigate(pageRoutes.dashboard)}
                  >
                    Hem
                  </a>
                </li>
                <li>
                  <a
                    className={`ct_cursor_pointer ${pathname == pageRoutes?.treatment ? "active" : ""
                      }`}
                    onClick={() => navigate(pageRoutes.treatment)}
                  >
                    Behandlingar
                  </a>
                </li>
                <li>
                  <a
                    className={`ct_cursor_pointer ${pathname == pageRoutes?.ourTeam ? "active" : ""
                      }`}
                    onClick={() => navigate(pageRoutes.ourTeam)}
                  >
                    Vårt team
                  </a>
                </li>
                <li>
                  <a
                    className={`ct_cursor_pointer ${pathname == pageRoutes?.testimonial ? "active" : ""
                      }`}
                    onClick={() => navigate(pageRoutes.testimonial)}
                  >
                    Omdömen
                  </a>
                </li>
                <li>
                  <a
                    className={`ct_cursor_pointer ${pathname == pageRoutes?.blog ? "active" : ""
                      }`}
                    onClick={() => navigate(pageRoutes.blog)}
                  >
                    Bloggar
                  </a>
                </li>
                <li>
                  <a
                    className={`ct_cursor_pointer ${pathname == pageRoutes?.support ? "active" : ""
                      }`}
                    onClick={() => navigate(pageRoutes.support)}
                  >
                    Stöd
                  </a>
                </li>
                <li>
                  <a
                    className={`ct_cursor_pointer ${pathname == pageRoutes?.bookAppointment ? "active" : ""
                      }`}
                    onClick={() => navigate(pageRoutes.bookAppointment)}
                  >
                    Boka en tid
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
            <div className="ct_footer_links">
              <h4 className="text-white">Tjänster</h4>
              <ul>
                <li>
                  <a>Anti-åldrande</a>
                </li>
                <li>
                  <a>Rynkreducering</a>
                </li>
                <li>
                  <a>Ärrreducering av akne</a>
                </li>
                <li>
                  <a>Hudföryngring</a>
                </li>
                <li>
                  <a>Ansiktskonturering</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-row justify-between items-center border-t border-white-olive pt-4 sm:pt-6">
          <p className="mb-0 ct_ff_Quattrocento ct_fs_18 ">
            © 2025 Vanity Clinics
          </p>
          <a
            onClick={() => navigate(pageRoutes.privacyPolicy)}
            style={{ cursor: "pointer" }}
            className="ct_ff_Quattrocento  ct_fs_18"
          >
            Integritetspolicy
          </a>
          <a
            onClick={() => navigate(pageRoutes.termsNdCondition)}
            style={{ cursor: "pointer" }}
            className="ct_ff_Quattrocento  ct_fs_18"
          >
            Villkor
          </a>
          <div className="flex flex-row items-center gap-4">
            <p className="mb-0  ct_ff_Quattrocento ct_fs_18">Följ oss</p>
            <ul className="flex flex-row items-center gap-4">
              <li>
                <a href="https://www.instagram.com/vanityclinics/" target="_blank" rel="noopener noreferrer">
                  <img loading="lazy" src="assets/img/insta.svg" alt="" />
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/VanityClinics/" target="_blank" rel="noopener noreferrer">
                  <img loading="lazy" src="assets/img/facebook.svg" alt="" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
