import { useNavigate } from "react-router-dom";

const HeroSection = ({
  heading = "",
  breadcrumbItems = [],
  backgroundImage = "./assets/img/inner_banner.jpg",
}) => {
  const navigate = useNavigate();
  return (
    <section
      className="ct_inner_bg"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-12" data-aos="fade-up" data-aos-duration="1500">
            <h2 className="ct_fs_60 ct_ff_Quattrocento ct_fw_600 mb-3">
              {heading}
            </h2>
            <ul className="ct_breadcrumb">
              {breadcrumbItems?.map((item, index) => (
                <>
                  <li className={`${index != breadcrumbItems?.length - 1 && "ct_skin_clr_text"}`}>
                    {item.path ? (
                      <a onClick={() => navigate(item.path)}>
                        {item.name}
                      </a>
                    ) : (
                      item.name
                    )}
                  </li>
                  {index < breadcrumbItems.length - 1 && (
                    <li className={`${index != breadcrumbItems?.length - 1 && "ct_skin_clr_text"}`}>
                      <i className="fa-solid fa-angle-right"></i>
                    </li>
                  )}
                </>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
