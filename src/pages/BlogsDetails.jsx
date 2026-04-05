import { useEffect } from "react";
import Footer from "../components/Footer";
import { useDispatch } from "react-redux";
import Headers from "../components/Headers";
import { pipViewDateDetail } from "../auth/Pip";
import MetaHelmet from "../components/MetaTags";
import { pageRoutes } from "../routes/PageRoutes";
import { useNavigate, useLocation } from "react-router";
import { getMetaTagsData } from "../redux/actions/authActions";

const BlogsDetails = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { state } = useLocation();

  useEffect(() => {
    window.scroll(0, 0);
    dispatch(getMetaTagsData({ payload: "blog-detail-meta-tags" }));
  }, []);

  return (
    <div>
      <MetaHelmet />
      <Headers />
      <section
        className="ct_inner_bg"
        style={{ backgroundImage: `url(${"assets/img/inner_banner.jpg"})` }}
      >
        <div className="container">
          <div className="row">
            <div
              className="col-md-12"
              data-aos="fade-down"
              data-aos-duration="1500"
            >
              <h2 className="ct_fs_60 ct_ff_Quattrocento ct_fw_600 mb-3">
                {state?.data?.blog_name ?? ""}
              </h2>
              <ul className="ct_breadcrumb">
                <li className="ct_skin_clr_text">
                  <a onClick={() => navigate(pageRoutes.dashboard)}>
                    Hem
                  </a>
                </li>
                <li className="ct_skin_clr_text">
                  <i className="fa-solid fa-angle-right"></i>
                </li>
                <li className="ct_skin_clr_text">
                  <a onClick={() => navigate(pageRoutes.blog)}>
                    Bloggar
                  </a>
                </li>
                <li className="ct_skin_clr_text">
                  <i className="fa-solid fa-angle-right"></i>
                </li>
                <li>{state?.data?.blog_name ? state?.data?.blog_name?.slice(0, 30) : ""}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ct_pt_60 ct_pb_60 ct_px_80">
        <div className="container-fluid">
          <div
            className="col-md-12"
            data-aos="fade-up"
            data-aos-duration="1500"
          >
            <div className="ct_blog_detail_big_img">
              <img loading="lazy"
                src={
                  state?.data?.blog_image ?? "assets/img/blog/blog_detail.png"
                }
                alt=""
                className="ct_img_h_400 ct_object_cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="pt-3 ct_pb_60 ct_px_80"
        data-aos="fade-down"
        data-aos-duration="1500"
      >
        <div className="row align-items-center">
          <div className="col-md-9 mb-4 mb-md-0">
            <div className="mt-5">
              <h4 className="ct_fs_28 ct_fw_700 mb-3">
                {state?.data?.blog_name ?? ""}
              </h4>
              <p className="mb-3 ct_ff_QuattrocentoSans ct_fw_700 ct_fs_18">
                {state?.data?.blogCategory?.name && `Category Name: ${state?.data?.blogCategory?.name || "#N/A"}`}
              </p>
              <p className="mb-3 ct_ff_QuattrocentoSans ct_fw_700 ct_fs_18">
                {state?.data?.createdAt && `Published :   On ${pipViewDateDetail(state?.data?.createdAt) || "#N/A"}`} {state?.data?.published_by && `| By ${state?.data?.published_by || "#N/A"}`}
              </p>
              <p className="ct_ff_QuattrocentoSans ct_fs_18">
                {state?.data?.blog_description ?? ""}
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BlogsDetails;
