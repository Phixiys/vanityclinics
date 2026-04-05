import { useEffect } from "react";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { pipViewDate7 } from "../auth/Pip";
import { useNavigate } from "react-router";
import Headers from "../components/Headers";
import MetaHelmet from "../components/MetaTags";
import { Rating } from "react-simple-star-rating";
import { pageRoutes } from "../routes/PageRoutes";
import { useSelector, useDispatch } from "react-redux";
import { fetchTreatmentReview, getHeroBannerDetail, getMetaTagsData } from "../redux/actions/authActions";

const Testimonial = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { BannerDetails, treatmentReviews, isLoading } = useSelector((state) => state.authReducer);

  useEffect(() => {
    window.scroll(0, 0);
    dispatch(getHeroBannerDetail({ payload: { banner_name: "testemonial-hero-banner" } }))
    dispatch(fetchTreatmentReview());
    dispatch(getMetaTagsData({ payload: "testemonial-meta-tags" }));
  }, []);

  if (isLoading) {
    return <Loader />;
  };
  return (
    <div>
      <MetaHelmet />
      <Headers />
      <section
        className="ct_inner_bg"
        style={{ backgroundImage: `url(${BannerDetails?.banner_url || "./assets/img/inner_banner.jpg"})` }}
      >
        <div className="container">
          <div className="row">
            <div
              className="col-md-12"
              data-aos="fade-down"
              data-aos-duration="1500"
            >
              <h2 className="ct_fs_60 ct_ff_Quattrocento ct_fw_600 mb-3">
                {BannerDetails?.heading || "Testimonials"}
              </h2>
              <ul className="ct_breadcrumb">
                <li>
                  <a
                    className="ct_cursor_pointer"
                    onClick={() => navigate(pageRoutes.dashboard)}
                  >
                    Hem
                  </a>
                </li>
                <li className="ct_skin_clr_text">
                  <i className="fa-solid fa-angle-right"></i>
                </li>
                <li>Omdömen</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ct_pt_100 ct_pb_100 ct_px_80">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div
                className="mb-4 text-center"
                data-aos="fade-up"
                data-aos-duration="1500"
              >
                <h3 className="ct_fs_45 ct_fw_700 mt-1 ct_ff_Quattrocento ct_skin_clr_text ">
                  {BannerDetails?.sub_heading ?? ""}
                </h3>
                <p className="ct_ff_QuattrocentoSans ct_fs_20">
                  {BannerDetails?.tag_line ?? ""}
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            {treatmentReviews?.length != 0 &&
              treatmentReviews?.map((item, index) => (
                <div
                  className="col-xl-4 col-lg-6 col-md-6 mb-4"
                  data-aos="fade-right"
                  data-aos-duration="1500"
                  key={index}
                >
                  <div className="ct_testimonial_card">
                    <div className="ct_testimonial_cnt">
                      <div className="d-flex align-items-center gap-3 mb-4 ct_flex_direction_col_767">
                        <h4 className="ct_fs_24 ct_ff_Quattrocento mb-0">
                          {item?.name ?? ''}
                        </h4>
                        <div className="d-flex align-items-center gap-2">
                          <Rating
                            initialValue={item?.rating ?? 0}
                            allowFraction
                            readonly
                          />
                        </div>
                      </div>
                      <p className="ct_ff_QuattrocentoSans ct_scroll_200 ct_custom_scroll">
                        {item?.review ?? ''}
                      </p>
                      <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
                        <span className="ct_fs_16 ct_fw_700  ct_text_op_0_3">
                          {item?.createdAt ? pipViewDate7(item?.createdAt) : ''}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Testimonial;
