import { useEffect } from "react";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { useNavigate } from "react-router";
import Headers from "../components/Headers";
import MetaHelmet from "../components/MetaTags";
import { pageRoutes } from "../routes/PageRoutes";

import { useSelector, useDispatch } from "react-redux";
import { fetchOurTeam } from "../redux/actions/ourTeamAction";
import TeamMemberCard from "../components/TeamMemberCard";
import {
  getHeroBannerDetail,
  getMetaTagsData,
} from "../redux/actions/authActions";

const OurTeam = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { BannerDetails } = useSelector((state) => state.authReducer);
  const { ourTeamList, isLoading } = useSelector(
    (state) => state.ourTeamReducer,
  );

  useEffect(() => {
    window.scroll(0, 0);
    dispatch(fetchOurTeam());
    dispatch(
      getHeroBannerDetail({ payload: { banner_name: "our-team-hero-banner" } }),
    );
    dispatch(getMetaTagsData({ payload: "our-teams-meta-tags" }));
  }, [dispatch]);

  if (isLoading) {
    return <Loader />;
  }
  return (
    <div>
      <MetaHelmet />
      <Headers />
      <section
        className="py-10"
        style={{
          backgroundImage: `url(${BannerDetails?.banner_url || "./assets/img/inner_banner.jpg"})`,
        }}
      >
        <div className="container mx-auto">
          <div className="">
            <h2 className="">{BannerDetails?.heading || "Vårt team"}</h2>
            <ul className="">
              <li>
                <a className="" onClick={() => navigate(pageRoutes.dashboard)}>
                  Hem
                </a>
              </li>
              <li className="">
                <i className=""></i>
              </li>
              <li>Vårt team</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="">
        <div className="container mx-auto">
          <div className="py-7">
            <h3 className="">{BannerDetails?.sub_heading ?? ""}</h3>
            <p className="">{BannerDetails?.tag_line ?? ""}</p>
          </div>
          <div className="pt-4 pb-12 card__container justify-center">
            {ourTeamList?.length != 0 ? (
              <>
                {ourTeamList?.map((item, index) => (
                  <TeamMemberCard key={index} item={item} />
                ))}
              </>
            ) : (
              <p className="flex justify-center">Inga personer hittades.</p>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default OurTeam;
