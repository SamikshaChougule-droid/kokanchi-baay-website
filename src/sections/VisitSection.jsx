
import {
  MapPin,
  Phone,
  Clock,
  ArrowUpRight,
  Navigation,
} from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const RESTAURANT_DETAILS = {
  address: "",
  phone: "",
  hours: "",
  mapUrl: "",
};

export default function VisitSection({ language = "en" }) {
  const isMarathi = language === "mr";

  const details = [
    {
      icon: MapPin,
      label: isMarathi ? "रेस्टॉरंटचा पत्ता" : "RESTAURANT ADDRESS",
      value:
        RESTAURANT_DETAILS.address ||
        (isMarathi ? "पत्ता लवकरच उपलब्ध होईल." : "Address will be updated soon."),
      href: RESTAURANT_DETAILS.mapUrl || null,
    },
    {
      icon: Phone,
      label: isMarathi ? "फोन नंबर" : "PHONE NUMBER",
      value:
        RESTAURANT_DETAILS.phone ||
        (isMarathi ? "फोन नंबर लवकरच उपलब्ध होईल." : "Phone number will be updated soon."),
      href: RESTAURANT_DETAILS.phone
        ? `tel:${RESTAURANT_DETAILS.phone.replace(/\s/g, "")}`
        : null,
    },
    {
      icon: Clock,
      label: isMarathi ? "वेळ" : "OPENING HOURS",
      value:
        RESTAURANT_DETAILS.hours ||
        (isMarathi ? "वेळ लवकरच उपलब्ध होईल." : "Opening hours will be updated soon."),
      href: null,
    },
  ];

  return (
    <section className="kb-section kb-visit" id="visit">
      <div className="kb-section-container">
        <div className="kb-visit-layout">
          <ScrollReveal direction="left">
            <div className="kb-visit-content">
              <span className="kb-eyebrow">
                <MapPin size={14} />
                {isMarathi ? "आम्हाला भेट द्या" : "COME VISIT US"}
              </span>

              <h2>
                {isMarathi ? (
                  <>तुमची जागा <span>तुमची वाट पाहत आहे</span></>
                ) : (
                  <>Your Table <span>Awaits</span></>
                )}
              </h2>

              <p>
                {isMarathi
                  ? "कोकांची बायला भेट द्या आणि कोकणच्या पारंपरिक चवींचा अनुभव घ्या."
                  : "Visit Kokanchi Baay and experience the traditional taste of the Konkan coast."}
              </p>

              <div className="kb-visit-details">
                {details.map((detail) => {
                  const Icon = detail.icon;

                  return (
                    <div className="kb-visit-detail" key={detail.label}>
                      <span className="kb-visit-detail-icon">
                        <Icon size={20} />
                      </span>

                      <div>
                        <small>{detail.label}</small>
                        {detail.href ? (
                          <a href={detail.href}>
                            {detail.value}
                            <ArrowUpRight size={13} />
                          </a>
                        ) : (
                          <p>{detail.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <div className="kb-visit-map">
              <div className="kb-visit-map-decoration kb-visit-map-decoration-one" />
              <div className="kb-visit-map-decoration kb-visit-map-decoration-two" />

              <div className="kb-visit-map-card">
                <div className="kb-visit-map-icon">
                  <MapPin size={27} />
                </div>

                <span className="kb-eyebrow">
                  {isMarathi ? "कोकणची चव" : "A TASTE OF KONKAN"}
                </span>

                <h3>Kokanchi Baay</h3>

                <p>
                  {isMarathi
                    ? "तुमचे स्वागत करण्यासाठी आम्ही उत्सुक आहोत."
                    : "We look forward to welcoming you."}
                </p>

                {RESTAURANT_DETAILS.mapUrl ? (
                  <a
                    href={RESTAURANT_DETAILS.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="kb-button kb-button-primary"
                  >
                    {isMarathi ? "दिशा पहा" : "Get Directions"}
                    <Navigation size={16} />
                  </a>
                ) : (
                  <span className="kb-visit-coming-soon">
                    {isMarathi ? "लोकेशनची माहिती लवकरच" : "Location details coming soon"}
                  </span>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
