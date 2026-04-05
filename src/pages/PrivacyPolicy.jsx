import { useEffect} from "react";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import Headers from "../components/Headers";
import MetaHelmet from "../components/MetaTags";
import { pageRoutes } from "../routes/PageRoutes";
import HeroSection from "../components/HeroSection";
import { useDispatch, useSelector } from "react-redux";
import { fetchPrivacy } from "../redux/actions/authActions";
import { getHeroBannerDetail, getMetaTagsData } from "../redux/actions/authActions";

const PrivacyPolicy = () => {
  const dispatch = useDispatch();
  const { BannerDetails, privacyDetail, isLoading } = useSelector(
    (state) => state.authReducer
  );

  useEffect(() => {
    window.scroll(0, 0);
    dispatch(fetchPrivacy());
    dispatch(
      getHeroBannerDetail({
        payload: { banner_name: "privacy-policy-hero-banner" },
      })
    );
    dispatch(getMetaTagsData({ payload: "privacy-policy-meta-tag" }));
  }, []);

  if (isLoading) {
    return <Loader />;
  };

  return (
    <div>
      <MetaHelmet />
      <Headers />
      <HeroSection
        heading={BannerDetails?.heading || "Integritetspolicy"}
        backgroundImage={BannerDetails?.banner_url}
        breadcrumbItems={[
          { name: "Hem", path: `${pageRoutes?.dashboard}` },
          {
            name: "Integritetspolicy",
          },
        ]}
      />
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
          <div className="row mt-4">
            <div className="col-md-12">
              <div dangerouslySetInnerHTML={{ __html: privacyDetail || "" }} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
