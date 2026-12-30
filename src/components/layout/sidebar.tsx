import * as React from "react";

import { Link } from "gatsby";

import { StaticImage } from "gatsby-plugin-image";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useSiteMetadata } from "../../hooks/use-site-metadata";

import { useSrcImages } from "../../hooks/use-src-image";

import LightBox from "../utils/lightbox";
// import Modal from "../utils/modal";
// import EventForm from "../forms/eventForm";

import * as sidebarStyles from "../../styles/modules/layout/sidebar.module.scss";

interface SidebarProps {
    handleLegendClick: (sectionId: string) => void;
    activeSection: string;
    mobilePartnersRef?: React.RefObject<HTMLDivElement>;
}

const Sidebar: React.FC<SidebarProps> = ({ handleLegendClick, activeSection, mobilePartnersRef }) => {
    const { communication } = useSiteMetadata();
    const { beyondConcrete } = useSrcImages();
    // const [isModalOpen, setIsModalOpen] = useState(false);
    // const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    // const [countdown, setCountdown] = useState(5);

    // const handleOpenModal = () => {
    //     setIsModalOpen(true);
    //     setShowSuccessMessage(false);
    // };

    // const handleCloseModal = () => {
    //     setIsModalOpen(false);
    //     setShowSuccessMessage(false);
    //     setCountdown(10);
    // };

    // const handleRegistrationSuccess = () => {
    //     setShowSuccessMessage(true);
    //     setCountdown(10);

    //     const timer = setInterval(() => {
    //         setCountdown((prev) => {
    //             if (prev <= 1) {
    //                 clearInterval(timer);
    //                 setIsModalOpen(false);
    //                 setShowSuccessMessage(false);
    //                 setCountdown(10);
    //                 return 0;
    //             }
    //             return prev - 1;
    //         });
    //     }, 1000);
    // };

    return (
        <>
            <aside className={sidebarStyles.aside}>
                <div id="events" className={sidebarStyles.asideEvents}>
                    <h2>Evenementen</h2>

                    <ul className={sidebarStyles.asideEventsActive}>
                        <li>
                            <LightBox
                                image={beyondConcrete}
                                alt="De vijf makers van Beyond Concrete samen in de studio, omringd door hun kunstwerken."
                            />
                            <h3>Beyond Concrete</h3>
                            <p>
                                Wat groeit er als jongeren de ruimte krijgen om hun verhaal te vertellen? Vier jonge
                                makers werkten een jaar lang onder begeleiding van kunstenaar Genge aan hun artistieke
                                ontwikkeling. In Beyond Concrete komen hun kunst en persoonlijke verhalen samen in een
                                tentoonstelling over veerkracht, identiteit en groei.
                            </p>
                            <p>
                                Een initiatief van Stichting Keep It Real. Van <b>18 november t/m 4 december 2026</b>{" "}
                                gratis te bezoeken bij{" "}
                                <a href="https://whatishappeninghere.com/" target="_blank" rel="noopener noreferrer">
                                    <u>WIHH Gallery</u>
                                </a>{" "}
                                in Amsterdam.
                            </p>
                            <a href="https://beyondconcrete.nl" target="_blank" rel="noopener noreferrer">
                                Ontdek Beyond Concrete
                            </a>
                        </li>
                    </ul>

                    {/* <hr /> */}

                    {/* <h3>Afgelopen evenementen</h3> */}

                    {/* <ul className={sidebarStyles.asideEventsArchive}>
                        <li>
                            <LightBox
                                image={flexZijn}
                                alt="Flex Zijn - Wenner Regales - Dinsdag 27 mei 2025 @ Flexbieb, Talbotstraat 46 in IJburg"
                            />
                        </li>
                        <li>
                            <LightBox
                                image={kunstEnCultuur}
                                alt="Kunst En Cultuurmarkt - Zaterdag 12 april 2025 @ Zandkasteel, Amsterdam Zuidoost"
                            />
                        </li>
                    </ul> */}
                </div>

                <div id="podcast" className={sidebarStyles.asidePodcast}>
                    <iframe
                        title="Keep It Real Podcast"
                        src="https://open.spotify.com/embed/show/7wDDGz0HtXhn3WPCJ3KLcO?utm_source=generator"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        className="spotify"
                    />
                </div>

                <div id="legend" className={sidebarStyles.asideLegend}>
                    <h2>
                        KiR <span>:</span>
                    </h2>
                    <ul>
                        <li>
                            <button
                                onClick={() => handleLegendClick("intro")}
                                className={activeSection === "intro" ? sidebarStyles.active : ""}
                            >
                                Keep It Real
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("approach")}
                                className={activeSection === "approach" ? sidebarStyles.active : ""}
                            >
                                Onze aanpak
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("route")}
                                className={activeSection === "route" ? sidebarStyles.active : ""}
                            >
                                Kies de route die bij je past
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("whatwedo")}
                                className={activeSection === "whatwedo" ? sidebarStyles.active : ""}
                            >
                                Wat we doen
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("whykeepitreal")}
                                className={activeSection === "whykeepitreal" ? sidebarStyles.active : ""}
                            >
                                Waarom Keep It Real
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("podcast")}
                                className={activeSection === "podcast" ? sidebarStyles.active : ""}
                            >
                                Beluister onze podcast
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("projects")}
                                className={activeSection === "projects" ? sidebarStyles.active : ""}
                            >
                                Projecten uit de praktijk
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("impact")}
                                className={activeSection === "impact" ? sidebarStyles.active : ""}
                            >
                                Impact die zichtbaar wordt
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("ourteam")}
                                className={activeSection === "ourteam" ? sidebarStyles.active : ""}
                            >
                                Ons team
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("contact")}
                                className={activeSection === "contact" ? sidebarStyles.active : ""}
                            >
                                Samen iets betekenen
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => handleLegendClick("partners")}
                                className={activeSection === "partners" ? sidebarStyles.active : ""}
                            >
                                Onze partners
                            </button>
                        </li>
                    </ul>
                </div>

                <Link to="/persoonlijke-begeleiding/">Aanmeldformulier persoonlijke begeleiding</Link>

                {/* <div id="actual" className={sidebarStyles.asideActual}>
                    <p>
                        <strong>
                            Keep It Real is genomineerd voor de OMARMprijs en we
                            hebben jouw stem nodig! Tell a friend to tell a
                            friend.
                        </strong>
                    </p>
                    <p>
                        Tot <u>9 juli 2025</u> kan jij stemmen op Keep It Real.
                        Wij geloven in talenten, kansen en de kracht van de
                        volgende generatie en begeleiden en helpen jongeren bij
                        het nemen van de regie over hun leven.
                    </p>
                    <p>
                        📅 De winnaar wordt bekendgemaakt op donderdag 16
                        oktober.
                    </p>
                    <a
                        href="https://www.pact-amsterdam.nl"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        Klik hier om jouw stem uit te brengen
                    </a>
                    <LightBox
                        image={omarmprijs}
                        alt="Omarmprijs 2025 - Stem op Keep It Real!"
                    />
                </div> */}

                <div id="contact" className={sidebarStyles.asideContact} hidden>
                    <h2>Word lid van Keep It Real</h2>

                    <p>Wil je deel uitmaken van ons team of meer informatie over onze programma's?</p>

                    <p>
                        <Link to="/contact/">Neem contact met ons op</Link> via onze website of sociale media. Samen
                        kunnen we het verschil maken voor de jongeren van vandaag en morgen.{" "}
                        <strong>Keep It Real!</strong>
                    </p>
                </div>

                <div id="media" className={sidebarStyles.asideMedia}>
                    <h2>In de media</h2>

                    <ul>
                        <li>
                            <a
                                href="https://www.parool.nl/amsterdam/ex-gedetineerden-motiveren-leerlingen-in-zuidoost-om-op-het-rechte-pad-te-blijven-je-bent-geen-pussy-als-je-nee-zegt~b2fdfa0b/?referrer=https://www.google.com/"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                <p>
                                    Ex-gedetineerden motiveren leerlingen in Zuidoost om op het rechte pad te blijven:
                                    ‘Je bent geen pussy als je nee zegt’ <small>Bron: Het Parool</small>
                                </p>
                                <FontAwesomeIcon icon={"square-arrow-up-right"} />
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://www.rtl.nl/nieuws/artikel/5593434/jongeren-wapenbezit-hoogste-jaren"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                <p>
                                    Aanpak wapens onder jongeren faalt: aantal misdrijven naar hoogste niveau in jaren{" "}
                                    <small>Bron: RTL Nieuws</small>
                                </p>
                                <FontAwesomeIcon icon={"square-arrow-up-right"} />
                            </a>
                        </li>
                    </ul>
                </div>

                <div id="press" className={sidebarStyles.asidePress}>
                    <p>
                        Media of persvragen? Neem contact op met de afdeling Communicatie via{" "}
                        <a href={`mailto:${communication}`} target="_blank" rel="noopener noreferrer">
                            {communication}
                        </a>
                        .
                    </p>
                </div>

                <div ref={mobilePartnersRef} className={sidebarStyles.asidePartners}>
                    <h2>Onze partners</h2>
                    <hr />
                    <div>
                        <a href="https://clipjesfabriek.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage
                                src="../../images/partners/clipjes-fabriek.jpeg"
                                alt="Clipjes Fabriek"
                                width={100}
                            />
                        </a>
                        <a href="https://www.amsterdam.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage
                                src="../../images/partners/gemeente-amsterdam.jpeg"
                                alt="Gemeente Amsterdam"
                                width={100}
                            />
                        </a>
                        <a href="https://www.orion.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage
                                src="../../images/partners/orion-college.jpeg"
                                alt="Orion College"
                                width={100}
                            />
                        </a>
                        <a href="https://www.teylingereind.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage
                                src="../../images/partners/teylingereind.png"
                                alt="Teylingereind"
                                width={100}
                            />
                        </a>
                        <a href="https://www.uva.nl/" target="_blank" rel="noopener noreferrer">
                            <StaticImage
                                src="../../images/partners/universiteit-van-amsterdam.jpeg"
                                alt="Universiteit van Amsterdam"
                                width={100}
                            />
                        </a>
                    </div>
                </div>
            </aside>

            {/* <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={showSuccessMessage ? "" : "Aanmelden voor Back to School"}
            >
                {showSuccessMessage ?
                    <div>
                        <h3>
                            <FontAwesomeIcon icon={"circle-check"} /> Aanmelding verstuurd!
                        </h3>
                        <p>Check je mail voor een bevestiging!</p>
                        <small>
                            Dit venster verdwijnt over {countdown} seconde
                            {countdown === 1 ? "" : "n"}...
                        </small>
                    </div>
                :   <div>
                        <p>Vul het formulier hieronder in *</p>
                        <EventForm onSuccess={handleRegistrationSuccess} eventName="Back to School" />
                    </div>
                }
            </Modal> */}
        </>
    );
};

export default Sidebar;
