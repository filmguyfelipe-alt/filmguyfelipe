import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

type DayStatus = "available" | "booked" | "limited";

interface CalendarDay {
  date: string; // YYYY-MM-DD
  status: DayStatus;
}

// Customize these entries to mark your booked/limited days
const initialBookedDays: CalendarDay[] = [
  { date: "2026-03-07", status: "booked" },
  { date: "2026-03-08", status: "booked" },
  { date: "2026-03-14", status: "limited" },
  { date: "2026-03-21", status: "booked" },
  { date: "2026-03-22", status: "booked" },
  { date: "2026-03-28", status: "limited" },
  { date: "2026-04-04", status: "booked" },
  { date: "2026-04-05", status: "booked" },
  { date: "2026-04-11", status: "limited" },
  { date: "2026-04-18", status: "booked" },
  { date: "2026-04-25", status: "booked" },
  { date: "2026-04-26", status: "booked" },
];

const statusColors: Record<DayStatus, string> = {
  available: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  booked: "bg-red-500/20 text-red-400 border-red-500/30",
  limited: "bg-amber-500/20 text-amber-400 border-amber-500/30",
};

const statusLabels: Record<DayStatus, string> = {
  available: "Available",
  booked: "Booked",
  limited: "Limited",
};

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const CalendarPage = () => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [bookedDays] = useState<CalendarDay[]>(initialBookedDays);

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const monthName = new Date(currentYear, currentMonth).toLocaleString("default", { month: "long" });

  const getStatus = (day: number): DayStatus => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const found = bookedDays.find((d) => d.date === dateStr);
    return found?.status || "available";
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
              Availability
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-[0.85]">
              Book<span className="text-foreground/50">ing</span>
            </h1>
            <div className="w-16 h-px bg-foreground/30 mb-6" />
            <p className="text-muted-foreground font-body max-w-2xl mb-12 leading-relaxed">
              Check my availability below. Green dates are open, yellow means limited
              availability, and red means fully booked.
            </p>
          </AnimatedSection>

          {/* Legend */}
          <AnimatedSection delay={0.1}>
            <div className="flex flex-wrap gap-6 mb-10">
              {(Object.keys(statusColors) as DayStatus[]).map((status) => (
                <div key={status} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-sm border ${statusColors[status]}`} />
                  <span className="text-xs tracking-[0.15em] uppercase text-muted-foreground font-body">
                    {statusLabels[status]}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="border border-border p-6 md:p-10">
              {/* Month nav */}
              <div className="flex items-center justify-between mb-8">
                <button onClick={prevMonth} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-body">
                  ← Prev
                </button>
                <h2 className="text-2xl md:text-3xl font-bold">
                  {monthName} <span className="text-foreground/50">{currentYear}</span>
                </h2>
                <button onClick={nextMonth} className="text-muted-foreground hover:text-foreground transition-colors text-sm font-body">
                  Next →
                </button>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {DAYS_OF_WEEK.map((d) => (
                  <div key={d} className="text-center text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-body py-2">
                    {d}
                  </div>
                ))}
              </div>

              {/* Days grid */}
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const status = getStatus(day);
                  return (
                    <motion.div
                      key={day}
                      className={`aspect-square flex items-center justify-center border rounded-sm text-sm font-body cursor-default ${statusColors[status]}`}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      {day}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <p className="text-center text-xs text-muted-foreground font-body mt-8">
              To customize dates, edit the <code className="text-foreground/70">initialBookedDays</code> array in CalendarPage.tsx
            </p>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default CalendarPage;
