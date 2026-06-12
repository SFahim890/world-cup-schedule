import { useState } from "react";

const matches = [
  { date: "১২ জুন", team1: "মেক্সিকো 🇲🇽", team2: "দক্ষিণ আফ্রিকা 🇿🇦", time: "রাত ৬টা" },
  { date: "১২ জুন", team1: "দ.কোরিয়া 🇰🇷", team2: "চেক প্রজাতন্ত্র 🇨🇿", time: "সকাল ৮টা" },
  { date: "১৩ জুন", team1: "কানাডা 🇨🇦", team2: "বসনিয়া 🇧🇦", time: "রাত ১টা" },
  { date: "১৩ জুন", team1: "যুক্তরাষ্ট্র 🇺🇸", team2: "পারাগুয়ে 🇵🇾", time: "সকাল ৭টা" },
  { date: "১৪ জুন", team1: "কাতার 🇶🇦", team2: "সুইজারল্যান্ড 🇨🇭", time: "রাত ১টা" },
  { date: "১৪ জুন", team1: "ব্রাজিল 🇧🇷", team2: "মরক্কো 🇲🇦", time: "ভোর ৪টা" },
  { date: "১৪ জুন", team1: "হাইতি 🇭🇹", team2: "স্কটল্যান্ড 🏴󠁧󠁢󠁳󠁣󠁴󠁿", time: "সকাল ৭টা" },
  { date: "১৫ জুন", team1: "অস্ট্রেলিয়া 🇦🇺", team2: "তুরস্ক 🇹🇷", time: "রাত ১টা" },
  { date: "১৫ জুন", team1: "জার্মানি 🇩🇪", team2: "কুরাসাও 🇨🇼", time: "রাত ১১টা" },
  { date: "১৫ জুন", team1: "নেদারল্যান্ডস 🇳🇱", team2: "জাপান 🇯🇵", time: "রাত ২টা" },
  { date: "১৫ জুন", team1: "আইভোরিকোস্ট 🇨🇮", team2: "ইকুয়েডর 🇪🇨", time: "ভোর ৫টা" },
  { date: "১৫ জুন", team1: "সুইডেন 🇸🇪", team2: "তিউনিসিয়া 🇹🇳", time: "সকাল ৮টা" },
  { date: "১৬ জুন", team1: "স্পেন 🇪🇸", team2: "কেপ ভার্দে 🇨🇻", time: "রাত ১০টা" },
  { date: "১৬ জুন", team1: "বেলজিয়াম 🇧🇪", team2: "মিশর 🇪🇬", time: "রাত ১টা" },
  { date: "১৬ জুন", team1: "সৌদি আরব 🇸🇦", team2: "উরুগুয়ে 🇺🇾", time: "ভোর ৪টা" },
  { date: "১৬ জুন", team1: "ইরান 🇮🇷", team2: "নিউজিল্যান্ড 🇳🇿", time: "সকাল ৭টা" },
  { date: "১৭ জুন", team1: "ফ্রান্স 🇫🇷", team2: "সেনেগাল 🇸🇳", time: "রাত ১টা" },
  { date: "১৭ জুন", team1: "ইরাক 🇮🇶", team2: "নরওয়ে 🇳🇴", time: "ভোর ৪টা" },
  { date: "১৭ জুন", team1: "আর্জেন্টিনা 🇦🇷", team2: "আলজেরিয়া 🇩🇿", time: "সকাল ৭টা" },
  { date: "১৭ জুন", team1: "অস্ট্রিয়া 🇦🇹", team2: "জর্ডান 🇯🇴", time: "সকাল ১০টা" },
  { date: "১৮ জুন", team1: "পর্তুগাল 🇵🇹", team2: "কঙ্গো 🇨🇩", time: "রাত ১১টা" },
  { date: "১৮ জুন", team1: "ইংল্যান্ড 🏴󠁧󠁢󠁥󠁮󠁧󠁿", team2: "ক্রোয়েশিয়া 🇭🇷", time: "রাত ২টা" },
  { date: "১৮ জুন", team1: "ঘানা 🇬🇭", team2: "পানামা 🇵🇦", time: "ভোর ৫টা" },
  { date: "১৮ জুন", team1: "উজবেকিস্তান 🇺🇿", team2: "কলম্বিয়া 🇨🇴", time: "সকাল ৮টা" },
  { date: "১৮ জুন", team1: "চেক প্রজাতন্ত্র 🇨🇿", team2: "দক্ষিণ আফ্রিকা 🇿🇦", time: "রাত ১০টা" },
  { date: "১৯ জুন", team1: "সুইজারল্যান্ড 🇨🇭", team2: "বসনিয়া 🇧🇦", time: "রাত ১টা" },
  { date: "১৯ জুন", team1: "কানাডা 🇨🇦", team2: "কাতার 🇶🇦", time: "ভোর ৪টা" },
  { date: "১৯ জুন", team1: "মেক্সিকো 🇲🇽", team2: "দ.কোরিয়া 🇰🇷", time: "সকাল ৭টা" },
  { date: "২০ জুন", team1: "যুক্তরাষ্ট্র 🇺🇸", team2: "অস্ট্রেলিয়া 🇦🇺", time: "রাত ১টা" },
  { date: "২০ জুন", team1: "স্কটল্যান্ড 🏴󠁧󠁢󠁳󠁣󠁴󠁿", team2: "মরক্কো 🇲🇦", time: "ভোর ৪টা" },
  { date: "২০ জুন", team1: "ব্রাজিল 🇧🇷", team2: "হাইতি 🇭🇹", time: "সকাল ৬:৩০টা" },
  { date: "২০ জুন", team1: "তুরস্ক 🇹🇷", team2: "পারাগুয়ে 🇵🇾", time: "সকাল ৯টা" },
  { date: "২১ জুন", team1: "জার্মানি 🇩🇪", team2: "আইভোরিকোস্ট 🇨🇮", time: "রাত ২টা" },
  { date: "২১ জুন", team1: "ইকুয়েডর 🇪🇨", team2: "কুরাসাও 🇨🇼", time: "ভোর ৬টা" },
  { date: "২১ জুন", team1: "তিউনিসিয়া 🇹🇳", team2: "জাপান 🇯🇵", time: "সকাল ১০টা" },
  { date: "২২ জুন", team1: "স্পেন 🇪🇸", team2: "সৌদি আরব 🇸🇦", time: "রাত ১০টা" },
  { date: "২২ জুন", team1: "বেলজিয়াম 🇧🇪", team2: "ইরান 🇮🇷", time: "রাত ১টা" },
  { date: "২২ জুন", team1: "উরুগুয়ে 🇺🇾", team2: "কেপ ভার্দে 🇨🇻", time: "ভোর ৪টা" },
  { date: "২২ জুন", team1: "নিউজিল্যান্ড 🇳🇿", team2: "মিশর 🇪🇬", time: "সকাল ৭টা" },
  { date: "২২ জুন", team1: "আর্জেন্টিনা 🇦🇷", team2: "অস্ট্রিয়া 🇦🇹", time: "রাত ১১টা" },
  { date: "২৩ জুন", team1: "ফ্রান্স 🇫🇷", team2: "ইরাক 🇮🇶", time: "রাত ৩টা" },
  { date: "২৩ জুন", team1: "নরওয়ে 🇳🇴", team2: "সেনেগাল 🇸🇳", time: "সকাল ৬টা" },
  { date: "২৩ জুন", team1: "জর্ডান 🇯🇴", team2: "আলজেরিয়া 🇩🇿", time: "সকাল ৯টা" },
  { date: "২৩ জুন", team1: "পর্তুগাল 🇵🇹", team2: "উজবেকিস্তান 🇺🇿", time: "রাত ১১টা" },
  { date: "২৪ জুন", team1: "ইংল্যান্ড 🏴󠁧󠁢󠁥󠁮󠁧󠁿", team2: "ঘানা 🇬🇭", time: "রাত ২টা" },
  { date: "২৪ জুন", team1: "পানামা 🇵🇦", team2: "ক্রোয়েশিয়া 🇭🇷", time: "ভোর ৫টা" },
  { date: "২৪ জুন", team1: "কানাডা 🇨🇦", team2: "সুইজারল্যান্ড 🇨🇭", time: "রাত ১টা" },
  { date: "২৫ জুন", team1: "বসনিয়া 🇧🇦", team2: "কাতার 🇶🇦", time: "রাত ১টা" },
  { date: "২৫ জুন", team1: "স্কটল্যান্ড 🏴󠁧󠁢󠁳󠁣󠁴󠁿", team2: "ব্রাজিল 🇧🇷", time: "ভোর ৪টা" },
  { date: "২৫ জুন", team1: "মরক্কো 🇲🇦", team2: "হাইতি 🇭🇹", time: "ভোর ৪টা" },
  { date: "২৫ জুন", team1: "মেক্সিকো 🇲🇽", team2: "চেক প্রজাতন্ত্র 🇨🇿", time: "সকাল ৭টা" },
  { date: "২৫ জুন", team1: "দ.কোরিয়া 🇰🇷", team2: "দ.আফ্রিকা 🇿🇦", time: "সকাল ৭টা" },
  { date: "২৫ জুন", team1: "ইকুয়েডর 🇪🇨", team2: "জার্মানি 🇩🇪", time: "রাত ২টা" },
  { date: "২৬ জুন", team1: "কুরাসাও 🇨🇼", team2: "আইভোরিকোস্ট 🇨🇮", time: "রাত ২টা" },
  { date: "২৬ জুন", team1: "জাপান 🇯🇵", team2: "সুইডেন 🇸🇪", time: "ভোর ৫টা" },
  { date: "২৬ জুন", team1: "তিউনিসিয়া 🇹🇳", team2: "নেদারল্যান্ডস 🇳🇱", time: "ভোর ৫টা" },
  { date: "২৬ জুন", team1: "যুক্তরাষ্ট্র 🇺🇸", team2: "তুরস্ক 🇹🇷", time: "সকাল ৮টা" },
  { date: "২৬ জুন", team1: "পারাগুয়ে 🇵🇾", team2: "অস্ট্রেলিয়া 🇦🇺", time: "সকাল ৮টা" },
  { date: "২৭ জুন", team1: "নরওয়ে 🇳🇴", team2: "সেনেগাল 🇸🇳", time: "রাত ১টা" },
  { date: "২৭ জুন", team1: "উরুগুয়ে 🇺🇾", team2: "স্পেন 🇪🇸", time: "সকাল ৬টা" },
  { date: "২৭ জুন", team1: "কেপ ভার্দে 🇨🇻", team2: "সৌদি আরব 🇸🇦", time: "সকাল ৬টা" },
  { date: "২৭ জুন", team1: "নিউজিল্যান্ড 🇳🇿", team2: "বেলজিয়াম 🇧🇪", time: "সকাল ৬টা" },
  { date: "২৭ জুন", team1: "মিশর 🇪🇬", team2: "ইরান 🇮🇷", time: "সকাল ৬টা" },
  { date: "২৮ জুন", team1: "পানামা 🇵🇦", team2: "ইংল্যান্ড 🏴󠁧󠁢󠁥󠁮󠁧󠁿", time: "রাত ৩টা" },
  { date: "২৮ জুন", team1: "ক্রোয়েশিয়া 🇭🇷", team2: "ঘানা 🇬🇭", time: "রাত ৩টা" },
  { date: "২৮ জুন", team1: "কলম্বিয়া 🇨🇴", team2: "পর্তুগাল 🇵🇹", time: "ভোর ৪:৩০টা" },
  { date: "২৮ জুন", team1: "কঙ্গো 🇨🇩", team2: "উজবেকিস্তান 🇺🇿", time: "সকাল ৮টা" },
  { date: "২৮ জুন", team1: "জর্ডান 🇯🇴", team2: "আর্জেন্টিনা 🇦🇷", time: "সকাল ৮টা" },
  { date: "২৮ জুন", team1: "আলজেরিয়া 🇩🇿", team2: "অস্ট্রিয়া 🇦🇹", time: "সকাল ৮টা" },
];

const groupByDate = (matches) => {
  return matches.reduce((acc, match) => {
    if (!acc[match.date]) acc[match.date] = [];
    acc[match.date].push(match);
    return acc;
  }, {});
};

export default function App() {
  const grouped = groupByDate(matches);
  const dates = Object.keys(grouped);
  const [activeDate, setActiveDate] = useState(dates[0]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0e27 0%, #111827 50%, #0d1b2a 100%)",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#fff",
      padding: "0",
    }}>
      <div style={{
        background: "linear-gradient(90deg, #c8102e 0%, #a50024 40%, #002868 100%)",
        padding: "24px 20px 20px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.03) 10px, rgba(255,255,255,0.03) 20px)",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: "13px", letterSpacing: "4px", color: "#FFD700", fontWeight: 700, marginBottom: "6px" }}>
            ⚽ FIFA WORLD CUP 2026 ⚽
          </div>
          <div style={{ fontSize: "22px", fontWeight: 900, color: "#fff", lineHeight: 1.2 }}>
            ফিফা ফুটবল বিশ্বকাপ
          </div>
          <div style={{ fontSize: "28px", fontWeight: 900, color: "#FFD700", lineHeight: 1.1 }}>
            গ্রুপ পর্বের সময়সূচি
          </div>
          <div style={{
            display: "inline-block", marginTop: "10px",
            background: "rgba(255,215,0,0.15)",
            border: "1px solid rgba(255,215,0,0.4)",
            borderRadius: "20px", padding: "4px 14px",
            fontSize: "12px", color: "#FFD700", letterSpacing: "1px"
          }}>
            USA · CANADA · MEXICO
          </div>
        </div>
      </div>

      <div style={{
        overflowX: "auto", background: "rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        padding: "0 8px", display: "flex", gap: "4px", scrollbarWidth: "none",
      }}>
        {dates.map(date => (
          <button key={date} onClick={() => setActiveDate(date)} style={{
            flexShrink: 0, padding: "12px 14px",
            background: activeDate === date ? "linear-gradient(135deg, #c8102e, #a50024)" : "transparent",
            border: "none",
            color: activeDate === date ? "#fff" : "rgba(255,255,255,0.5)",
            fontSize: "13px", fontWeight: activeDate === date ? 700 : 400,
            cursor: "pointer",
            borderBottom: activeDate === date ? "2px solid #FFD700" : "2px solid transparent",
            transition: "all 0.2s", whiteSpace: "nowrap", borderRadius: "4px 4px 0 0",
          }}>
            {date}
          </button>
        ))}
      </div>

      <div style={{ padding: "16px 14px", maxWidth: "600px", margin: "0 auto" }}>
        <div style={{
          fontSize: "11px", color: "rgba(255,215,0,0.7)", letterSpacing: "2px",
          marginBottom: "12px", textAlign: "center", fontWeight: 600,
        }}>
          {activeDate} — {grouped[activeDate]?.length} টি ম্যাচ
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {grouped[activeDate]?.map((match, idx) => (
            <div key={idx} style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)",
              border: "1px solid rgba(255,255,255,0.1)", borderRadius: "14px",
              padding: "14px 16px", display: "grid",
              gridTemplateColumns: "1fr auto 1fr", alignItems: "center",
              gap: "8px", position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", left: 0, top: 0, bottom: 0, width: "3px",
                background: "linear-gradient(180deg, #c8102e, #FFD700)",
                borderRadius: "14px 0 0 14px",
              }} />
              <div style={{ textAlign: "right", paddingLeft: "8px" }}>
                <div style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{match.team1}</div>
              </div>
              <div style={{ textAlign: "center", minWidth: "72px" }}>
                <div style={{
                  background: "linear-gradient(135deg, #c8102e, #a50024)",
                  borderRadius: "20px", padding: "3px 10px",
                  fontSize: "11px", fontWeight: 800, color: "#fff",
                  letterSpacing: "1px", marginBottom: "4px",
                }}>VS</div>
                <div style={{ fontSize: "11px", color: "#FFD700", fontWeight: 600 }}>{match.time}</div>
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.3 }}>{match.team2}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        textAlign: "center", padding: "20px",
        color: "rgba(255,255,255,0.3)", fontSize: "11px",
        borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: "10px",
      }}>
        ⚽ সকল সময় বাংলাদেশ সময় অনুযায়ী
      </div>
    </div>
  );
}
