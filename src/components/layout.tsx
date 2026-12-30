import * as React from "react";

import { useLocation } from "@reach/router";

import { StaticImage } from "gatsby-plugin-image";

import { library } from "@fortawesome/fontawesome-svg-core";
import {
    faXmark,
    faSquareArrowUpRight,
    faHandHoldingHand,
    faPeopleArrows,
    faHandshake,
    faUsers,
    faPersonChalkboard,
    faUsersViewfinder,
    faLanguage,
    faRightLong,
    faSquareEnvelope,
    faPlay,
    faPause,
    faVolumeMute,
    faVolumeUp,
    faExpand,
    faCircleCheck,
    faChevronDown,
    faChevronRight,
    faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

import {
    faInstagram,
    faFacebook,
    faTiktok,
    faYoutube,
    faSpotify,
    faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

library.add(
    faInstagram,
    faFacebook,
    faTiktok,
    faYoutube,
    faSpotify,
    faXmark,
    faSquareArrowUpRight,
    faHandHoldingHand,
    faPeopleArrows,
    faHandshake,
    faUsers,
    faPersonChalkboard,
    faUsersViewfinder,
    faLanguage,
    faRightLong,
    faSquareEnvelope,
    faPlay,
    faPause,
    faVolumeMute,
    faVolumeUp,
    faExpand,
    faCircleCheck,
    faChevronDown,
    faChevronRight,
    faEnvelope,
    faLinkedin,
);

import Header from "./layout/header";
import Hero from "./layout/hero";
import Sidebar from "./layout/sidebar";
import Footer from "./layout/footer";
import StickyTag from "./layout/stickytag";

import ResponsiveTag from "./helpers/respoTag";

import "../styles/layout.scss";

interface LayoutProps {
    children: React.ReactNode;
    handleLegendClick?: (sectionId: string) => void;
    activeSection?: string;
    mobilePartnersRef?: React.RefObject<HTMLDivElement>;
}

const Layout: React.FC<LayoutProps> = ({ children, handleLegendClick, activeSection = "", mobilePartnersRef }) => {
    const { pathname } = useLocation();

    return (
        <>
            <div className="keep-it-real">
                <Header />
                {pathname === "/" && <Hero />}

                <div className="keep-it-real__main">
                    <main>{children}</main>

                    {pathname === "/" && handleLegendClick && (
                        <Sidebar
                            handleLegendClick={handleLegendClick}
                            activeSection={activeSection}
                            partnersRef={mobilePartnersRef}
                        />
                    )}
                </div>

                <div className="keep-it-real__logo">
                    <StaticImage src="../images/logo/KIR-light-icon.png" alt="Keep It Real Watermark" />
                </div>

                <StickyTag />
                <Footer />
            </div>

            {process.env.NODE_ENV === "development" && <ResponsiveTag />}
        </>
    );
};

export default Layout;
