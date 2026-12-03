import { Calendar, MapPin, Clock, Users, ChevronRight, ChevronDown, Video, Images, FileText, ClipboardList, Image as ImageIcon } from "lucide-react";
import UTCNHeader from "@/components/UTCNHeader";
import ProjectFooter from "@/components/ProjectFooter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { useEffect, useRef, useState } from "react";

const Evenimente = () => {
  const { t } = useLanguage();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [agendaOpen, setAgendaOpen] = useState(false);
  const agendaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!agendaOpen) return;
    const onDocMouseDown = (e: MouseEvent) => {
      if (agendaRef.current && !agendaRef.current.contains(e.target as Node)) {
        setAgendaOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAgendaOpen(false);
    };
    document.addEventListener("mousedown", onDocMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [agendaOpen]);

  // Sample upcoming events - these can be replaced with real data
  const upcomingEvents = [
    {
      id: 1,
      titleKey: "events.event1Title",
      descKey: "events.event1Desc",
      date: "2026-01-28",
      time: "11:00",
      locationKey: "events.event1Location",
      type: "info",
      meetingLink: "https://teams.microsoft.com/meet/31560641977205?p=W5CkLN4VxGYSUXTuOo"
    },
    {
      id: 2,
      titleKey: "events.event2Title",
      descKey: "events.event2Desc",
      date: "2026-03-16",
      time: "15:45",
      locationKey: "events.event2Location",
      type: "promotion",
      link: "/galerie-foto#ev1",
    },
    {
      id: 3,
      titleKey: "events.event4Title",
      descKey: "events.event4Desc",
      date: "2026-04-21",
      time: "15:45",
      locationKey: "events.event4Location",
      type: "promotion",
      link: "/galerie-foto#ev2",
    },
    {
      id: 4,
      titleKey: "events.event5Title",
      descKey: "events.event5Desc",
      date: "2026-05-21",
      time: "15:45",
      locationKey: "events.event5Location",
      type: "promotion",
      link: "/galerie-foto#ev3",
    },
    {
      id: 5,
      titleKey: "events.event6Title",
      descKey: "events.event6Desc",
      date: "2026-06-04",
      time: "15:45",
      locationKey: "events.event6Location",
      type: "promotion",
      link: "/galerie-foto#ev4",
    },
    {
      id: 6,
      titleKey: "events.event7Title",
      descKey: "events.event7Desc",
      date: "2026-10-07",
      time: "15:45",
      locationKey: "events.event7Location",
      type: "promotion",
    },
    {
      id: 7,
      titleKey: "events.event8Title",
      descKey: "events.event8Desc",
      date: "2026-11-04",
      time: "15:45",
      locationKey: "events.event8Location",
      type: "promotion",
    },
    {
      id: 8,
      titleKey: "events.event9Title",
      descKey: "events.event9Desc",
      date: "2026-12-09",
      time: "11:00",
      locationKey: "events.event9Location",
      type: "promotion",
      featured: true,
      mapLink: "https://www.google.com/maps/search/?api=1&query=Aula%20Alexandru%20Dom%C8%99a%2C%20str.%20Constantin%20Daicoviciu%2015%2C%20Cluj-Napoca",
    },
  ];

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "info":
        return "bg-blue-500";
      case "promotion":
        return "bg-green-500";
      case "workshop":
        return "bg-[#F5A623]";
      case "deadline":
        return "bg-[#BE1E2D]";
      default:
        return "bg-gray-500";
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ro-RO", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] flex flex-col">
      <UTCNHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#BE1E2D]/5 via-white to-[#F5A623]/5 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#BE1E2D]/10 border border-[#BE1E2D]/20 mb-6">
                <Calendar className="w-4 h-4 text-[#BE1E2D]" />
                <span className="text-sm font-medium text-[#BE1E2D]">{t("events.badge")}</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2b2b2b] mb-6 leading-tight">
                {t("events.title")}
              </h1>
              <p className="text-lg text-[#666] max-w-2xl mx-auto">
                {t("events.subtitle")}
              </p>
            </div>
          </div>
        </section>

        {/* Events Grid with Calendar */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Events List */}
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 bg-[#BE1E2D] rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-[#2b2b2b]">
                      {t("events.upcomingTitle")}
                    </h2>
                  </div>

                  <div className="space-y-4">
                    {upcomingEvents.map((event) => {
                      const Wrapper = event.link ? "a" : "div";
                      const wrapperProps = event.link ? { href: event.link } : {};
                      return (
                        <Wrapper
                          key={event.id}
                          {...wrapperProps}
                          className={`rounded-xl p-6 transition-all group block ${
                            event.featured
                              ? "bg-gradient-to-r from-[#BE1E2D]/[0.07] via-white to-white border border-[#BE1E2D]/30 border-l-4 border-l-[#BE1E2D] shadow-md hover:shadow-lg"
                              : "bg-white shadow-sm border border-gray-100 hover:shadow-md"
                          } ${event.link ? "cursor-pointer" : ""}`}
                        >
                          <div className="flex items-start gap-4">
                            {/* Date Badge */}
                            <div className="flex-shrink-0 text-center">
                              <div
                                className={`w-16 h-16 rounded-lg flex flex-col items-center justify-center ${
                                  event.featured ? "bg-[#BE1E2D] shadow-sm" : "bg-[#BE1E2D]/10"
                                }`}
                              >
                                <span
                                  className={`text-2xl font-bold ${
                                    event.featured ? "text-white" : "text-[#BE1E2D]"
                                  }`}
                                >
                                  {new Date(event.date).getDate()}
                                </span>
                                <span
                                  className={`text-xs uppercase ${
                                    event.featured ? "text-white/85" : "text-[#BE1E2D]"
                                  }`}
                                >
                                  {new Date(event.date).toLocaleDateString("ro-RO", { month: "short" })}
                                </span>
                              </div>
                            </div>

                            {/* Event Details */}
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {event.featured && (
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#BE1E2D] text-white text-[10px] font-bold uppercase tracking-wider">
                                    {t("events.conferenceBadge")}
                                  </span>
                                )}
                                <span className={`w-2 h-2 rounded-full ${getEventTypeColor(event.type)}`}></span>
                                <span className="text-xs font-medium text-[#666] uppercase">
                                  {t(`events.type.${event.type}`)}
                                </span>
                              </div>
                              <h3
                                className={`font-semibold text-[#2b2b2b] mb-2 group-hover:text-[#BE1E2D] transition-colors ${
                                  event.featured ? "text-xl" : "text-lg"
                                }`}
                              >
                                {t(event.titleKey)}
                              </h3>
                              <p className="text-sm text-[#666] mb-3">
                                {t(event.descKey)}
                              </p>
                              <div className="flex flex-wrap items-center gap-4 text-sm text-[#888]">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{event.time}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  <span>{t(event.locationKey)}</span>
                                </div>
                              </div>
                              {event.meetingLink && (
                                <a
                                  href={event.meetingLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-[#5059C9] text-white text-sm font-medium rounded-lg hover:bg-[#4048b8] transition-colors"
                                >
                                  <Video className="w-4 h-4" />
                                  {t("events.joinMeeting")}
                                </a>
                              )}
                              {event.mapLink && (
                                <a
                                  href={event.mapLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-[#BE1E2D] hover:underline"
                                >
                                  <MapPin className="w-4 h-4" />
                                  {t("events.viewOnMap")}
                                </a>
                              )}
                              {event.featured && (
                                <div className="flex flex-wrap gap-2 mt-4">
                                  <div ref={agendaRef} className="relative">
                                    <button
                                      type="button"
                                      aria-expanded={agendaOpen}
                                      aria-haspopup="true"
                                      onClick={() => setAgendaOpen((v) => !v)}
                                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#BE1E2D] text-white text-sm font-medium hover:bg-[#a01825] transition-colors"
                                    >
                                      <FileText className="w-4 h-4" />
                                      {t("events.resAgenda")}
                                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${agendaOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    {agendaOpen && (
                                      <div className="absolute left-0 top-full mt-2 z-20 min-w-[220px] rounded-lg border border-[#BE1E2D]/20 bg-white shadow-lg overflow-hidden">
                                        <a
                                          href="/agenda-conferinta-impact-utcn-ro.pdf"
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          onClick={() => setAgendaOpen(false)}
                                          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#2b2b2b] hover:bg-[#BE1E2D]/5 transition-colors"
                                        >
                                          <FileText className="w-4 h-4 text-[#BE1E2D]" />
                                          {t("events.agendaRo")}
                                        </a>
                                        <a
                                          href="/agenda-conferinta-impact-utcn-en.pdf"
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          onClick={() => setAgendaOpen(false)}
                                          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#2b2b2b] border-t border-gray-100 hover:bg-[#BE1E2D]/5 transition-colors"
                                        >
                                          <FileText className="w-4 h-4 text-[#BE1E2D]" />
                                          {t("events.agendaEn")}
                                        </a>
                                      </div>
                                    )}
                                  </div>
                                  {[
                                    { key: "events.resRegister", icon: ClipboardList, href: "https://docs.google.com/forms/d/e/1FAIpQLSeFwaep30fp73HVmJwLnuYhWOH9tBGGC8HRtfdg8ApGwp_X4g/viewform?usp=publish-editor" },
                                    { key: "events.resPoster", icon: ImageIcon, href: "/afis-conferinta-impact-utcn.jpg" },
                                  ].map(({ key, icon: Icon, href }) =>
                                    href ? (
                                      <a key={key} href={href} target="_blank" rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#BE1E2D] text-white text-sm font-medium hover:bg-[#a01825] transition-colors">
                                        <Icon className="w-4 h-4" />{t(key)}
                                      </a>
                                    ) : (
                                      <span key={key} aria-disabled="true"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#BE1E2D]/30 bg-white text-[#BE1E2D]/70 text-sm font-medium cursor-not-allowed">
                                        <Icon className="w-4 h-4" />{t(key)}
                                        <span className="text-[10px] uppercase tracking-wide bg-[#BE1E2D]/10 px-1.5 py-0.5 rounded">{t("events.resSoon")}</span>
                                      </span>
                                    )
                                  )}
                                </div>
                              )}
                              {event.link && (
                                <span className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-[#BE1E2D]">
                                  <Images className="w-4 h-4" />
                                  {t("gallery.badge")}
                                </span>
                              )}
                            </div>

                            {/* Arrow */}
                            <ChevronRight className="w-5 h-5 text-[#ccc] group-hover:text-[#BE1E2D] transition-colors flex-shrink-0" />
                          </div>
                        </Wrapper>
                      );
                    })}
                  </div>

                  {/* No events message */}
                  {upcomingEvents.length === 0 && (
                    <div className="text-center py-12 bg-gray-50 rounded-xl">
                      <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-[#666]">{t("events.noEvents")}</p>
                    </div>
                  )}
                </div>

                {/* Calendar Sidebar */}
                <div className="lg:col-span-1">
                  <div className="sticky top-24">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                      <h3 className="text-lg font-semibold text-[#2b2b2b] mb-4 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-[#BE1E2D]" />
                        {t("events.calendarTitle")}
                      </h3>
                      <CalendarComponent
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border pointer-events-auto"
                      />
                    </div>

                    {/* Legend */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mt-4">
                      <h3 className="text-sm font-semibold text-[#2b2b2b] mb-3">
                        {t("events.legend")}
                      </h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                          <span className="text-[#666]">{t("events.type.info")}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="w-3 h-3 rounded-full bg-green-500"></span>
                          <span className="text-[#666]">{t("events.type.promotion")}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="w-3 h-3 rounded-full bg-[#F5A623]"></span>
                          <span className="text-[#666]">{t("events.type.workshop")}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="w-3 h-3 rounded-full bg-[#BE1E2D]"></span>
                          <span className="text-[#666]">{t("events.type.deadline")}</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-gradient-to-r from-[#BE1E2D] to-[#a01825]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl font-bold text-white mb-4">
                {t("events.ctaTitle")}
              </h2>
              <p className="text-white/80 mb-6">
                {t("events.ctaDesc")}
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-[#BE1E2D] px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                {t("events.ctaButton")}
              </a>
            </div>
          </div>
        </section>
      </main>
      <ProjectFooter />
    </div>
  );
};

export default Evenimente;
