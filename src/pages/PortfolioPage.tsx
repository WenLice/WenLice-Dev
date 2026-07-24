import { useSearchParams, useParams } from "react-router-dom";
import { ProfileProvider } from "@/context/ProfileContext";
import { getProfileById } from "@/data/portfolio";
import Index from "./Index";
import NotFound from "./NotFound";

/**
 * Active developer: query string ?developer=profileId takes precedence,
 * then /:profileId, else default profile.
 * e.g. ?developer=roushan-singh or /roushan-singh
 */
const PortfolioPage = () => {
  const [searchParams] = useSearchParams();
  const { profileId: routeProfileId } = useParams<{ profileId?: string }>();
  const profileId = routeProfileId ?? searchParams.get("developer") ?? undefined;
  if (profileId && !getProfileById(profileId)) {
    return <NotFound />;
  }
  return (
    <ProfileProvider profileId={profileId}>
      <Index />
    </ProfileProvider>
  );
};

export default PortfolioPage;
