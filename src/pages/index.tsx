import React, { useRef, useState } from "react";

import { Link, type HeadFC, type PageProps } from "gatsby";

import { StaticImage } from "gatsby-plugin-image";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useSiteMetadata } from "../hooks/use-site-metadata";

import Layout from "../components/layout";
import Cta from "../components/ui/cta";

import { Seo } from "../components/seo";

import * as indexStyles from "../styles/modules/pages/index.module.scss";

const IndexPage: React.FC<PageProps> = () => {
    const { spotifyUrl } = useSiteMetadata();

    const [activeSection, setActiveSection] = useState<string>("");

    const introRef = useRef<HTMLDivElement>(null!);
    const approachRef = useRef<HTMLDivElement>(null!);
    const routeRef = useRef<HTMLDivElement>(null!);
    const whatwedoRef = useRef<HTMLDivElement>(null!);
    const whyKeepItRealRef = useRef<HTMLDivElement>(null!);
    const podcastRef = useRef<HTMLDivElement>(null!);
    const projectsRef = useRef<HTMLDivElement>(null!);
    const impactRef = useRef<HTMLDivElement>(null!);
    const ourteamRef = useRef<HTMLDivElement>(null!);
    const contactRef = useRef<HTMLDivElement>(null!);
    const desktopPartnersRef = useRef<HTMLDivElement>(null!);
    const mobilePartnersRef = useRef<HTMLDivElement>(null!);

    const handleScroll = (ref: React.RefObject<HTMLDivElement>) => {
        if (ref.current) {
            const yOffset = -167.5;
            const element = ref.current;
            const y = element.getBoundingClientRect().top + window.scrollY + yOffset;

            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    const handleLegendClick = (sectionId: string) => {
        setActiveSection(sectionId);
        const sections: Record<string, React.RefObject<HTMLDivElement>> = {
            intro: introRef,
            approach: approachRef,
            route: routeRef,
            whatwedo: whatwedoRef,
            whykeepitreal: whyKeepItRealRef,
            podcast: podcastRef,
            projects: projectsRef,
            impact: impactRef,
            ourteam: ourteamRef,
            contact: contactRef,
            partners: window.matchMedia("(min-width: 52em)").matches ? desktopPartnersRef : mobilePartnersRef,
        };
        if (sections[sectionId]?.current) {
            handleScroll(sections[sectionId]);
        }
    };

    return (
        <Layout
            handleLegendClick={handleLegendClick}
            activeSection={activeSection}
            mobilePartnersRef={mobilePartnersRef}
        >
            <div className={indexStyles.index}>
                <div className={indexStyles.indexPodcastMobile}>
                    <iframe
                        title="Keep It Real Podcast"
                        src="https://open.spotify.com/embed/show/7wDDGz0HtXhn3WPCJ3KLcO?utm_source=generator"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        className="spotify"
                    />
                </div>

                <div
                    id="intro"
                    ref={introRef}
                    className={activeSection === "intro" ? indexStyles.active : ""}
                >
                    <h1>Jongeren bereiken begint met hun wereld begrijpen.</h1>
                    <p>
                        Keep It Real verbindt jongeren met scholen, gemeenten en organisaties. Met
                        ervaringsdeskundigheid, pedagogische kennis en persoonlijke verhalen maken wij tijdens onze
                        workshops onderwerpen bespreekbaar die voor jongeren niet altijd vanzelfsprekend zijn. Zo
                        stimuleren we jongeren om bewust na te denken en weloverwogen keuzes te maken.
                    </p>
                    <div data-buttons>
                        <Link to="/workshops/">Bekijk het aanbod</Link>
                        <Link to="/contact/">Bespreek de mogelijkheden</Link>
                    </div>
                </div>

                <div id="anchors" className={indexStyles.indexAnchors}>
                    <h3>
                        KIR <span>:</span>
                    </h3>
                    <ul>
                        <li>
                            <button
                                onClick={() => handleLegendClick("intro")}
                                className={activeSection === "intro" ? indexStyles.active : ""}
                            >
                                Intro
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("approach")}
                                className={activeSection === "approach" ? indexStyles.active : ""}
                            >
                                Onze aanpak: echt contact maakt het verschil.
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("route")}
                                className={activeSection === "route" ? indexStyles.active : ""}
                            >
                                Kies de route die bij je past
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("whatwedo")}
                                className={activeSection === "whatwedo" ? indexStyles.active : ""}
                            >
                                Wat we doen
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("whykeepitreal")}
                                className={activeSection === "whykeepitreal" ? indexStyles.active : ""}
                            >
                                Waarom Keep It Real?
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("podcast")}
                                className={activeSection === "podcast" ? indexStyles.active : ""}
                            >
                                Beluister onze podcast
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("projects")}
                                className={activeSection === "projects" ? indexStyles.active : ""}
                            >
                                Projecten uit de praktijk
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("impact")}
                                className={activeSection === "impact" ? indexStyles.active : ""}
                            >
                                Impact die zichtbaar wordt
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("ourteam")}
                                className={activeSection === "ourteam" ? indexStyles.active : ""}
                            >
                                De mensen achter Keep It Real
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("contact")}
                                className={activeSection === "contact" ? indexStyles.active : ""}
                            >
                                Samen iets betekenen voor jongeren?
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("partners")}
                                className={activeSection === "partners" ? indexStyles.active : ""}
                            >
                                Onze partners
                            </button>
                        </li>
                    </ul>
                </div>

                <div
                    id="approach"
                    ref={approachRef}
                    className={activeSection === "approach" ? indexStyles.active : ""}
                >
                    <h2>Onze aanpak: echt contact maakt het verschil.</h2>
                    <p>
                        Wat speelt er écht bij jongeren? Niet alles is zichtbaar op school of binnen een instelling.
                        Door herkenning, vertrouwen en open gesprekken ontstaat ruimte voor andere perspectieven op
                        identiteit, veiligheid, groepsdruk en toekomst.
                    </p>
                </div>

                <div
                    id="route"
                    ref={routeRef}
                    className={`${indexStyles.indexRoute} ${activeSection === "route" ? indexStyles.active : ""}`}
                >
                    <h2>Kies de route die bij je past</h2>
                    <hr />
                    <ul>
                        <li>
                            <h3>Scholen, gemeenten & instanties</h3>{" "}
                            <p>
                                Ontdek onze workshops, de bijbehorende Take-overs, persoonlijke begeleiding en
                                projecten.
                            </p>
                            <div data-buttons>
                                <Link to="#!">Bekijk aanbod voor organisaties</Link>
                            </div>
                        </li>
                        <li>
                            <h3>Professionals</h3>
                            <p>
                                Vergroot je inzicht in straatcultuur, drillrap en de leefwereld van jongeren met onze
                                workshops en trainingen.
                            </p>
                            <div data-buttons>
                                <Link to="#!">Bekijk aanbod voor professionals</Link>
                            </div>
                        </li>
                        <li>
                            <h3>Jongeren & ouders</h3>
                            <p>Ontdek wie we zijn en lees hoe persoonlijke begeleiding werkt.</p>
                            <div data-buttons>
                                <Link to="#!">Meer over persoonlijke begeleiding</Link>
                            </div>
                        </li>
                    </ul>
                </div>

                <div
                    id="whatwedo"
                    ref={whatwedoRef}
                    className={`${indexStyles.indexWhatWeDo} ${activeSection === "whatwedo" ? indexStyles.active : ""}`}
                >
                    <h2>Wat we doen</h2>
                    <hr />
                    <ul>
                        <li>
                            <h3>Workshops</h3>
                            <p>
                                Interactieve sessies rond identiteit, weerbaarheid, keuzes en sociale druk. KIR
                                Take-overs zijn onderdeel van het workshopaanbod.
                            </p>
                        </li>
                        <li>
                            <h3>Persoonlijke begeleiding</h3>
                            <p>
                                Individuele ondersteuning voor jongeren die extra aandacht en begeleiding nodig hebben.
                            </p>
                        </li>
                        <li>
                            <h3>Workshops & trainingen voor professionals</h3>
                            <p>
                                Praktische kennis en perspectieven om jongeren beter te begrijpen, signalen te herkennen
                                en aan te sluiten op hun leefwereld.
                            </p>
                        </li>
                        <li>
                            <h3>Projecten & initiatieven</h3>
                            <p>
                                Creatieve projecten en samenwerkingen, onder andere in onderwijs en justitiële
                                instellingen.
                            </p>
                        </li>
                    </ul>
                    <div data-buttons>
                        <Link to="/workshops/">Bekijk het volledige aanbod</Link>
                        <Link to="/persoonlijke-begeleiding/">Aanmelden persoonlijke begeleiding</Link>
                    </div>
                </div>

                <div
                    id="whykeepitreal"
                    ref={whyKeepItRealRef}
                    className={activeSection === "whykeepitreal" ? indexStyles.active : ""}
                >
                    <h2>Waarom Keep It Real?</h2>
                    <p>
                        Wij praten niet alleen over jongeren, maar vooral mét jongeren. Onze ervaringsdeskundigen en
                        professionals combineren eigen ervaringen met kennis uit de praktijk. Zo ontstaat vertrouwen en
                        brengen we jongeren, scholen en organisaties dichter bij elkaar.
                    </p>
                </div>

                {/* <div className={indexStyles.indexResults}>
                    <h2>Resultaten</h2>
                    <div>
                        <div>
                            <p>+100 jongeren begeleid</p>
                        </div>
                        <div>
                            <p>+100 jongeren begeleid</p>
                        </div>
                        <div>
                            <p>+100 jongeren begeleid</p>
                        </div>
                    </div>
                </div> */}

                <div
                    id="podcast-section"
                    ref={podcastRef}
                    className={`${indexStyles.indexPodcastDesktop} ${activeSection === "podcast" ? indexStyles.active : ""}`}
                >
                    <h2>Keep It Real Podcast: echte gesprekken, echte verhalen</h2>
                    <p>
                        Ook buiten het klaslokaal is er ruimte voor belangrijke gesprekken. In de{" "}
                        <strong>Keep It Real Podcast</strong> delen gasten persoonlijke verhalen en perspectieven op
                        onderwerpen die jongeren en hun omgeving raken.
                    </p>

                    <a href={spotifyUrl} target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon icon={["fab", "spotify"]} size="2x" />
                        Beluister de podcast
                    </a>
                </div>

                <div
                    id="projects"
                    ref={projectsRef}
                    className={activeSection === "projects" ? indexStyles.active : ""}
                >
                    <h2>Projecten uit de praktijk</h2>
                    <p>
                        Naast workshops en begeleiding werkt Keep It Real aan projecten waarin creativiteit, ervaring en
                        maatschappelijke betrokkenheid samenkomen. Van kunstprojecten tot activiteiten binnen
                        instellingen.
                    </p>
                    <div data-buttons="true">
                        <Link to="/projecten/">Ontdek onze projecten</Link>
                    </div>
                </div>

                <div
                    id="impact"
                    ref={impactRef}
                    className={activeSection === "impact" ? indexStyles.active : ""}
                >
                    <h2>Impact die zichtbaar wordt</h2>
                    <p>
                        De waarde van Keep It Real zit in de verbindingen die ontstaan en wat deelnemers en partners
                        daarvan meenemen. Hier laten we straks concrete ervaringen, projecten en resultaten zien.
                    </p>
                </div>

                <div
                    id="team"
                    ref={ourteamRef}
                    className={activeSection === "ourteam" ? indexStyles.active : ""}
                >
                    <h2>De mensen achter Keep It Real</h2>
                    <p>
                        Verschillende achtergronden, gedeelde betrokkenheid. Maak kennis met de mensen die hun kennis,
                        ervaring en verhalen inzetten om jongeren verder te helpen.
                    </p>
                    <div data-buttons="true">
                        <Link to="/over-ons/#team">Ontmoet het team</Link>
                    </div>
                </div>

                <div
                    id="contact"
                    ref={contactRef}
                    className={activeSection === "contact" ? indexStyles.active : ""}
                >
                    <h2>Samen iets betekenen voor jongeren?</h2>
                    <p>
                        Zoek je voor jouw school, gemeente of organisatie een aanpak die aansluit bij jongeren? Of wil
                        je professionals versterken met kennis en inzicht in thema’s als straatcultuur, drillrap en de
                        leefwereld van jongeren? Vertel ons wat er speelt. We denken graag met je mee.
                    </p>
                    <div data-buttons="true">
                        <Link to="/contact/">Bespreek de mogelijkheden</Link>
                    </div>
                </div>

                <div
                    id="partners"
                    ref={desktopPartnersRef}
                    className={`${indexStyles.indexPartners} ${activeSection === "partners" ? indexStyles.active : ""}`}
                >
                    <h2>Onze partners</h2>
                    <hr />
                    <div>
                        <a href="https://clipjesfabriek.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage
                                src="../images/partners/clipjes-fabriek.jpeg"
                                alt="Clipjes Fabriek"
                                width={100}
                            />
                        </a>
                        <a href="https://www.amsterdam.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage
                                src="../images/partners/gemeente-amsterdam.jpeg"
                                alt="Gemeente Amsterdam"
                                width={100}
                            />
                        </a>
                        <a href="https://www.orion.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage src="../images/partners/orion-college.jpeg" alt="Orion College" width={100} />
                        </a>
                        <a href="https://www.teylingereind.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage src="../images/partners/teylingereind.png" alt="Teylingereind" width={100} />
                        </a>
                        <a href="https://www.uva.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage
                                src="../images/partners/universiteit-van-amsterdam.jpeg"
                                alt="Universiteit van Amsterdam"
                                width={100}
                            />
                        </a>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default IndexPage;

export const Head: HeadFC = () => <Seo />;
