import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { getSubstring } from "../auth/Pip";
import { useNavigate } from "react-router";
import Headers from "../components/Headers";
import MetaHelmet from "../components/MetaTags";
import { pageRoutes } from "../routes/PageRoutes";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogCategories, fetchBlogs } from "../redux/actions/blogsActions";
import {
  getHeroBannerDetail,
  getMetaTagsData,
} from "../redux/actions/authActions";
const Blog = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [filterData, setFilterData] = useState("All");
  const { BannerDetails } = useSelector((state) => state.authReducer);
  const { blogList, isLoading, blog_categories } = useSelector(
    (state) => state.blogsReducer
  );

  const displayData = blogList?.filter((item) => {
    const data = filterData != "All" ? item?.categoryId == filterData : item;
    return data;
  });

  useEffect(() => {
    window.scroll(0, 0);
    dispatch(fetchBlogs());
    dispatch(fetchBlogCategories());
    dispatch(
      getHeroBannerDetail({ payload: { banner_name: "blog-hero-banner" } })
    );
    dispatch(getMetaTagsData({ payload: "blogs-meta-tags" }));
  }, [dispatch]);

  if (isLoading) {
    return <Loader />;
  }
  return (
    <div>
      <MetaHelmet />
      <Headers />
      <section
        className="ct_inner_bg"
        style={{
          backgroundImage: `url(${
            BannerDetails?.banner_url || "./assets/img/inner_banner.jpg"
          })`,
        }}
      >
        <div className="container">
          <div className="row">
            <div
              className="col-md-12"
              data-aos="fade-down"
              data-aos-duration="1500"
            >
              <h2 className="ct_fs_60 ct_ff_Quattrocento ct_fw_600 mb-3">
                {BannerDetails?.heading ?? "Bloggar"}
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
                <li>Bloggar</li>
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
                data-aos="fade-down"
                data-aos-duration="1500"
              >
                <h3 className="ct_fs_45 ct_fw_700 mt-1 ct_ff_Quattrocento ct_skin_clr_text ">
                  {BannerDetails?.sub_heading || ""}
                </h3>
                <p className="ct_ff_QuattrocentoSans ct_fs_20">
                  {BannerDetails?.tag_line || ""}
                </p>
              </div>
            </div>
          </div>
          <div className="pb-2">
            <select
              className="form-control ct_select_input"
              value={filterData}
              onChange={(e) => setFilterData(e.target.value)}
            >
              <option value="All">Välj kategori</option>
              {blog_categories?.length != 0 &&
                blog_categories?.map((item) => (
                  <option value={item?.id}>{item?.name ?? ""}</option>
                ))}
            </select>
          </div>
          <div className="row mt-4">
            {displayData?.length > 0 ? (
              <>
                {displayData?.map((item, index) => (
                  <div
                    className="ct_cursor_pointer col-xl-3 col-lg-6 col-md-6 mb-4"
                    data-aos="fade-right"
                    data-aos-duration="1500"
                    onClick={() =>
                      navigate(pageRoutes.blogDetails, {
                        state: { data: item },
                      })
                    }
                  >
                    <div className="ct_blog_card">
                      <figure>
                        <div className="ct_blog_img">
                          <img
                            loading="lazy"
                            src={item?.blog_image}
                            alt=""
                            className="ct_img_h_170 ct_object_cover"
                          />
                        </div>
                        <figcaption className=" ">
                          <h4 className="ct_fs_24 ct_fw_700 ct_ff_Quattrocento mb-3 ct_title_minimise">
                            {item?.blog_name}:
                          </h4>
                          <p className="ct_minimise_cnt ct_max_w_100">
                            {getSubstring(item?.blog_description)}
                          </p>
                          <div className="mt-4">
                            <a
                              onClick={() =>
                                navigate(pageRoutes.blogDetails, {
                                  state: { data: item },
                                })
                              }
                              className="ct_fw_600 ct_outlin_btn ct_w_fit_content mx-auto ct_border_radius_100"
                            >
                              Läs mer
                            </a>
                          </div>
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <h3 className="ct_fs_24 ct_fw_600 text-center">
                Inga poster hittades
              </h3>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Blog;
