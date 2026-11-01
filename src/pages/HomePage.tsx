import StaggeredMenu from "@/components/staggered-menu/StaggeredMenu";
import type {
  StaggeredMenuItem,
  StaggeredMenuSocialItem,
} from "@/components/staggered-menu/StaggeredMenu";
import AboutUsScroll from "@/components/about/AboutUsScroll";
import BoardMembersSection from "@/components/board/BoardMembersSection";
import UpcomingEvents from "@/components/events/UpcomingEvents";
import Footer from "@/components/footer/Footer";
import AeroHero2 from "@/components/ui/aero-hero-2";

import { TSA_COLORS } from "@/lib/brandColors"; // .ts file for StaggeredMenu

const base = import.meta.env.BASE_URL;

const menuItems: StaggeredMenuItem[] = [
  { label: "Home", ariaLabel: "Go to top of page", link: "/" },
  { label: "About", ariaLabel: "Go to about section", link: "#about" },
  { label: "Events", ariaLabel: "View the events page", link: "/events" },
  { label: "Board", ariaLabel: "Go to board section", link: "#board" },
  { label: "Gallery", ariaLabel: "View the gallery page", link: "/gallery" },
  { label: "Contact", ariaLabel: "Go to contact section", link: "#contact" },
  { label: "Join", ariaLabel: "View the join page", link: "/join" },
];

const socialItems: StaggeredMenuSocialItem[] = [
  { label: "Instagram", link: "https://instagram.com" },
  { label: "Facebook", link: "https://facebook.com" },
];

export default function HomePage() {
  return (
    <>
      <StaggeredMenu
        isFixed
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displayLogo={false}
        displaySocials
        displayItemNumbering
        menuButtonColor="#ffffff"
        openMenuButtonColor="#ffffff"
        changeMenuColorOnOpen
        colors={[TSA_COLORS.red500, "#FFFFFF", TSA_COLORS.navy700]}
        accentColor={TSA_COLORS.gold500}
        logoUrl={`${base}branding/logo.png`}
        className="font-body"
      />

      <AeroHero2 />

      <div id="about">
        <AboutUsScroll />
      </div>

      <UpcomingEvents />

      <div id="board">
        <BoardMembersSection />
      </div>

      <Footer />
    </>
  );
}

