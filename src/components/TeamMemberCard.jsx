import { useNavigate } from "react-router";
import { pageRoutes } from "../routes/PageRoutes";

const TeamMemberCard = ({ item }) => {
  const navigate = useNavigate();

  return (
    <div
      className="cursor-pointer"
      onClick={() =>
        navigate(pageRoutes.ourTeamDetails, {
          state: { data: item },
        })
      }
    >
      <article className="card__article">
        <img
          loading="lazy"
          src={
            item?.team_Member_photos[0]?.photo_url ??
            "assets/img/our-team/team_3.png"
          }
          alt=""
          className="card__img"
        />
        <div className="card__data">
          <span className="card__description text-xl">{item?.designation}</span>
          <h2 className="card__title text-2xl">{item?.member_name}</h2>
          <a href="#" className="card__button text-xl axoltl">
            LÄS MER
          </a>
        </div>
      </article>
    </div>
  );
};

export default TeamMemberCard;
