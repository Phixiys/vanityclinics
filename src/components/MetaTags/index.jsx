import Loader from "../Loader";
import { Helmet } from "react-helmet";
import { useSelector } from "react-redux";

const MetaHelmet = () => {
  const { metaData, isLoading } = useSelector((state) => state?.authReducer);

  if (isLoading) {
    return <Loader />;
  }
  return (
    <div>
      <Helmet>
        <title>{metaData?.title ?? "Vanity Clinics"}</title>
        <meta name="description" content={metaData?.description ?? "#N/A"} />
      </Helmet>
    </div>
  );
};

export default MetaHelmet;
