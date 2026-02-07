import { useState, useEffect, useCallback } from "react";

// ─── PROGRAM DATA ───────────────────────────────────────────────────────────
const WEEK_TEMPLATES = generateProgram();

function generateProgram() {
  // 12-week progressive program, 4 sessions/week
  // Session A: Upper Body Push + Core
  // Session B: Lower Body + Core
  // Session C: Upper Body Pull + Arms
  // Session D: Full Body + Core Focus

  const weeks = [];
  for (let w = 0; w < 12; w++) {
    const phase = w < 4 ? 0 : w < 8 ? 1 : 2; // Foundation, Build, Strength
    const phaseNames = ["Foundation", "Build", "Strength"];
    const baseSets = phase === 0 ? 2 : 3;
    const baseReps = phase === 0 ? 12 : phase === 1 ? 10 : 8;
    const restSec = phase === 0 ? 45 : phase === 1 ? 60 : 75;

    // Progressive weight increases within each phase
    const microCycle = w % 4; // 0-3 within each phase
    const weightBump = microCycle * 2.5; // +2.5lb each week within phase

    weeks.push({
      week: w + 1,
      phase: phaseNames[phase],
      sessions: [
        {
          id: `w${w + 1}s1`,
          name: "Upper Push + Core",
          day: "Session A",
          color: "#E8916E",
          exercises: [
            { name: "Dumbbell Bench Press", sets: baseSets, reps: baseReps, weight: 15 + phase * 5 + weightBump, unit: "lb DBs", rest: restSec,
              notes: "Lie flat on bench, feet firmly on floor. Press dumbbells up from chest level, arms extending fully. Lower slowly (3 sec) to chest. Keep wrists straight, shoulder blades pinched together." },
            { name: "Seated Overhead Press", sets: baseSets, reps: baseReps, weight: 10 + phase * 2.5 + weightBump, unit: "lb DBs", rest: restSec,
              notes: "Sit upright on bench (back supported if possible). Start with dumbbells at shoulder height, palms forward. Press straight up until arms are extended. Lower slowly to shoulders." },
            { name: "Incline Dumbbell Fly", sets: baseSets, reps: baseReps + 2, weight: 8 + phase * 2.5 + weightBump * 0.5, unit: "lb DBs", rest: restSec,
              notes: "Set bench to ~30° incline. Arms extended above chest with slight elbow bend. Open arms wide in an arc until you feel a chest stretch. Squeeze back to start." },
            { name: "Tricep Overhead Extension", sets: baseSets, reps: baseReps, weight: 10 + phase * 2.5 + weightBump, unit: "lb DB", rest: restSec,
              notes: "Stand or sit, hold one dumbbell with both hands behind your head, elbows pointing up. Extend arms to lift weight overhead. Lower slowly behind head. Keep elbows close to ears." },
            { name: "Dead Bug", sets: baseSets + 1, reps: 8, weight: 0, unit: "bodyweight", rest: 30,
              notes: "Lie on back, arms extended to ceiling, knees bent 90°. Slowly extend opposite arm and leg toward floor while pressing lower back into mat. Return and switch sides. 8 reps = 8 each side." },
            { name: "Plank Hold", sets: baseSets, reps: 1, weight: 0, unit: `${20 + phase * 10 + microCycle * 5} sec hold`, rest: 30,
              notes: "Forearms on mat, body in straight line from head to heels. Squeeze glutes, brace core as if about to be punched. Don't let hips sag or pike up. Breathe steadily." },
          ],
        },
        {
          id: `w${w + 1}s2`,
          name: "Lower Body + Core",
          day: "Session B",
          color: "#7BA68C",
          exercises: [
            { name: "Goblet Squat", sets: baseSets + 1, reps: baseReps, weight: 20 + phase * 5 + weightBump, unit: "lb DB", rest: restSec,
              notes: "Hold one dumbbell at chest with both hands, elbows pointing down. Feet shoulder-width apart, toes slightly out. Squat down keeping chest up and weight in heels. Go as low as comfortable, then drive up." },
            { name: "Romanian Deadlift", sets: baseSets, reps: baseReps, weight: 15 + phase * 5 + weightBump, unit: "lb DBs", rest: restSec,
              notes: "Stand with dumbbells in front of thighs. Hinge at hips, pushing butt back while keeping slight knee bend. Lower weights along legs until you feel hamstring stretch. Squeeze glutes to return to standing." },
            { name: "Walking Lunges", sets: baseSets, reps: 10, weight: 10 + phase * 2.5 + weightBump, unit: "lb DBs", rest: restSec,
              notes: "Hold dumbbells at sides. Step forward into a lunge — both knees at ~90°, back knee hovering above floor. Push off front foot to step into next lunge. 10 reps = 10 each leg." },
            { name: "Glute Bridge", sets: baseSets, reps: baseReps + 2, weight: 20 + phase * 5 + weightBump, unit: "lb barbell or DB on hips", rest: restSec,
              notes: "Lie on back, knees bent, feet flat on floor. Place weight on hip crease. Drive hips up by squeezing glutes until body forms a straight line from knees to shoulders. Pause 2 sec at top." },
            { name: "Stability Ball Stir-the-Pot", sets: baseSets, reps: 8, weight: 0, unit: "each direction", rest: 30,
              notes: "Forearms on stability ball in plank position. Make small circles with your forearms — 8 clockwise, then 8 counter-clockwise. Keep hips completely still and core braced." },
            { name: "Bird Dog", sets: baseSets, reps: 10, weight: 0, unit: "each side", rest: 30,
              notes: "On hands and knees. Extend opposite arm and leg until parallel with floor. Hold 2 seconds, return slowly. Keep hips level — imagine balancing a cup of water on your lower back." },
          ],
        },
        {
          id: `w${w + 1}s3`,
          name: "Upper Pull + Arms",
          day: "Session C",
          color: "#6B8EC4",
          exercises: [
            { name: "Bent-Over Dumbbell Row", sets: baseSets + 1, reps: baseReps, weight: 15 + phase * 5 + weightBump, unit: "lb DBs", rest: restSec,
              notes: "Hinge forward ~45°, knees slightly bent, dumbbells hanging. Pull weights to ribcage, squeezing shoulder blades together at top. Lower slowly. Keep back flat — don't round your spine." },
            { name: "Single-Arm Row", sets: baseSets, reps: baseReps, weight: 15 + phase * 5 + weightBump, unit: "lb DB", rest: restSec,
              notes: "One hand and knee on bench, other foot on floor. Row dumbbell to hip, elbow driving back and up. Squeeze at top for 1 sec. Lower slowly. Do all reps one side, then switch." },
            { name: "Band Pull-Apart", sets: baseSets + 1, reps: 15, weight: 0, unit: "resistance band", rest: 30,
              notes: "Hold band at shoulder width, arms extended in front at shoulder height. Pull band apart by squeezing shoulder blades together until band touches chest. Slow return. Great for posture!" },
            { name: "Bicep Curl", sets: baseSets, reps: baseReps, weight: 10 + phase * 2.5 + weightBump, unit: "lb DBs", rest: restSec,
              notes: "Stand with dumbbells at sides, palms forward. Curl both weights up, keeping elbows pinned to ribs. Squeeze at top, then lower slowly (3 sec down). Don't swing or use momentum." },
            { name: "Hammer Curl", sets: baseSets, reps: baseReps, weight: 10 + phase * 2.5 + weightBump, unit: "lb DBs", rest: restSec,
              notes: "Same as bicep curl but palms face each other throughout the movement. This targets the brachialis and forearms in addition to biceps." },
            { name: "Reverse Fly", sets: baseSets, reps: baseReps + 2, weight: 5 + phase * 2.5 + weightBump * 0.5, unit: "lb DBs", rest: restSec,
              notes: "Hinge forward at hips, arms hanging with slight elbow bend. Raise arms out to sides like wings, squeezing between shoulder blades. Lower slowly. Key exercise for posture improvement!" },
          ],
        },
        {
          id: `w${w + 1}s4`,
          name: "Full Body + Core Focus",
          day: "Session D",
          color: "#9B7EBD",
          exercises: [
            { name: "Sumo Squat", sets: baseSets, reps: baseReps, weight: 20 + phase * 5 + weightBump, unit: "lb DB", rest: restSec,
              notes: "Wide stance, toes pointed out ~45°. Hold one dumbbell with both hands between legs. Squat down keeping chest tall and knees tracking over toes. Drive up through heels." },
            { name: "Push-Up", sets: baseSets, reps: phase === 0 ? 8 : phase === 1 ? 10 : 12, weight: 0, unit: phase === 0 ? "knees OK" : "full", rest: restSec,
              notes: phase === 0
                ? "Start on knees if needed. Hands slightly wider than shoulders. Lower chest toward floor, then push up. Keep core tight — body in a straight line from knees to head."
                : "Hands slightly wider than shoulders, body in a straight line from head to heels. Lower until chest nearly touches floor. Push up explosively. Keep core tight throughout." },
            { name: "Dumbbell Deadlift", sets: baseSets, reps: baseReps, weight: 20 + phase * 5 + weightBump, unit: "lb DBs", rest: restSec,
              notes: "Stand with dumbbells in front of thighs. Hinge at hips and bend knees to lower weights toward floor, keeping them close to legs. Back stays flat. Drive through heels to stand." },
            { name: "Renegade Row", sets: baseSets, reps: 8, weight: 10 + phase * 2.5 + weightBump * 0.5, unit: "lb DBs", rest: restSec,
              notes: "Start in push-up position gripping dumbbells on floor. Row one weight to hip while stabilizing with the other arm. Lower and switch sides. 8 reps = 8 each side. Keep hips square to floor." },
            { name: "Pallof Press", sets: baseSets, reps: 10, weight: 0, unit: "resistance band, each side", rest: 30,
              notes: "Anchor band at chest height. Stand sideways, hold band at chest with both hands. Press arms straight out — the band will try to rotate you. Resist! Hold 2 sec extended, return to chest. 10 each side." },
            { name: "Side Plank", sets: baseSets, reps: 1, weight: 0, unit: `${15 + phase * 5 + microCycle * 5} sec each side`, rest: 30,
              notes: "Lie on side, forearm on mat, elbow under shoulder. Lift hips so body forms a straight line. Top arm on hip or extended to ceiling. Hold without letting hips drop. Do both sides." },
            { name: "Stability Ball Crunch", sets: baseSets, reps: 15, weight: 0, unit: "bodyweight", rest: 30,
              notes: "Sit on stability ball, walk feet forward until ball supports your lower/mid back. Hands behind head (don't pull on neck). Curl up, squeezing abs at top. Lower slowly over the ball for a stretch." },
          ],
        },
      ],
    });
  }
  return weeks;
}

// ─── UTILITY FUNCTIONS ──────────────────────────────────────────────────────
function getStorageKey(key) {
  try {
    const val = localStorage.getItem(`lift_${key}`);
    return val ? JSON.parse(val) : null;
  } catch { return null; }
}
function setStorageKey(key, val) {
  try { localStorage.setItem(`lift_${key}`, JSON.stringify(val)); } catch {}
}

function getWeekNumber(startDate) {
  const now = new Date();
  const start = new Date(startDate);
  const diff = now - start;
  return Math.max(1, Math.min(12, Math.floor(diff / (7 * 24 * 60 * 60 * 1000)) + 1));
}

function formatWeight(w) {
  if (w === 0) return "";
  return w % 1 === 0 ? w.toString() : w.toFixed(1);
}

// ─── MAIN APP ───────────────────────────────────────────────────────────────
export default function LiftApp() {
  const [screen, setScreen] = useState("home"); // home, session, history, feedback, settings
  const [currentWeek, setCurrentWeek] = useState(1);
  const [activeSession, setActiveSession] = useState(null);
  const [activeExerciseIdx, setActiveExerciseIdx] = useState(0);
  const [completedSets, setCompletedSets] = useState({});
  const [completions, setCompletions] = useState(() => getStorageKey("completions") || {});
  const [feedbackLog, setFeedbackLog] = useState(() => getStorageKey("feedback") || {});
  const [adjustments, setAdjustments] = useState(() => getStorageKey("adjustments") || {});
  const [startDate] = useState(() => getStorageKey("startDate") || new Date().toISOString());
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackSession, setFeedbackSession] = useState(null);
  const [streak, setStreak] = useState(0);
  const [showExerciseDetail, setShowExerciseDetail] = useState(null);
  const [timerActive, setTimerActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [sessionTimer, setSessionTimer] = useState(0);
  const [sessionTimerActive, setSessionTimerActive] = useState(false);

  // Persist start date
  useEffect(() => {
    if (!getStorageKey("startDate")) setStorageKey("startDate", startDate);
  }, [startDate]);

  // Calculate current week
  useEffect(() => {
    setCurrentWeek(getWeekNumber(startDate));
  }, [startDate]);

  // Persist state
  useEffect(() => { setStorageKey("completions", completions); }, [completions]);
  useEffect(() => { setStorageKey("feedback", feedbackLog); }, [feedbackLog]);
  useEffect(() => { setStorageKey("adjustments", adjustments); }, [adjustments]);

  // Calculate streak
  useEffect(() => {
    let s = 0;
    for (let w = currentWeek; w >= 1; w--) {
      const weekCompletions = Object.keys(completions).filter(k => k.startsWith(`w${w}s`)).length;
      if (weekCompletions >= 4) s++;
      else if (w < currentWeek) break;
    }
    setStreak(s);
  }, [completions, currentWeek]);

  // Rest timer
  useEffect(() => {
    let interval;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds(s => s - 1), 1000);
    } else if (timerSeconds === 0 && timerActive) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timerSeconds]);

  // Session timer
  useEffect(() => {
    let interval;
    if (sessionTimerActive) {
      interval = setInterval(() => setSessionTimer(s => s + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [sessionTimerActive]);

  const weekData = WEEK_TEMPLATES[currentWeek - 1];
  const weekCompletedCount = weekData ? weekData.sessions.filter(s => completions[s.id]).length : 0;

  // Apply adjustments to exercise weights
  const getAdjustedExercise = useCallback((exercise, sessionId) => {
    const key = exercise.name;
    const adj = adjustments[key];
    if (!adj) return exercise;
    let adjustedWeight = exercise.weight;
    let adjustedReps = exercise.reps;
    if (adj.weightDelta) adjustedWeight = Math.max(0, adjustedWeight + adj.weightDelta);
    if (adj.repsDelta) adjustedReps = Math.max(1, adjustedReps + adj.repsDelta);
    return { ...exercise, weight: adjustedWeight, reps: adjustedReps };
  }, [adjustments]);

  const startSession = (session) => {
    setActiveSession(session);
    setActiveExerciseIdx(0);
    setCompletedSets({});
    setSessionTimer(0);
    setSessionTimerActive(true);
    setScreen("session");
  };

  const toggleSet = (exerciseIdx, setIdx) => {
    const key = `${exerciseIdx}-${setIdx}`;
    setCompletedSets(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const isSetComplete = (exerciseIdx, setIdx) => !!completedSets[`${exerciseIdx}-${setIdx}`];

  const completeSession = () => {
    if (!activeSession) return;
    setCompletions(prev => ({
      ...prev,
      [activeSession.id]: { date: new Date().toISOString(), duration: sessionTimer }
    }));
    setSessionTimerActive(false);
    setFeedbackSession(activeSession);
    setShowFeedbackModal(true);
    setScreen("home");
  };

  const submitFeedback = (sessionId, feedback) => {
    setFeedbackLog(prev => ({ ...prev, [sessionId]: feedback }));

    // Auto-adjust based on feedback
    if (feedback.exercises) {
      const newAdj = { ...adjustments };
      feedback.exercises.forEach(ef => {
        if (ef.adjustment !== "just_right") {
          const current = newAdj[ef.name] || { weightDelta: 0, repsDelta: 0 };
          if (ef.adjustment === "too_heavy") {
            current.weightDelta = (current.weightDelta || 0) - 2.5;
          } else if (ef.adjustment === "too_light") {
            current.weightDelta = (current.weightDelta || 0) + 2.5;
          } else if (ef.adjustment === "too_many_reps") {
            current.repsDelta = (current.repsDelta || 0) - 2;
          } else if (ef.adjustment === "too_few_reps") {
            current.repsDelta = (current.repsDelta || 0) + 2;
          }
          newAdj[ef.name] = current;
        }
      });
      setAdjustments(newAdj);
    }
    setShowFeedbackModal(false);
    setFeedbackSession(null);
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  // ─── STYLES ─────────────────────────────────────────────────────────────
  const styles = {
    app: {
      fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
      background: "#1A1A2E",
      minHeight: "100vh",
      color: "#E8E8ED",
      maxWidth: 480,
      margin: "0 auto",
      position: "relative",
      overflow: "hidden",
    },
    topBar: {
      background: "linear-gradient(135deg, #16213E 0%, #1A1A2E 100%)",
      padding: "20px 24px 16px",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    },
    logo: {
      fontSize: 28,
      fontWeight: 800,
      letterSpacing: "-0.5px",
      background: "linear-gradient(135deg, #E8916E, #D4637A)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      margin: 0,
    },
    subtitle: {
      fontSize: 12,
      color: "#8888A0",
      letterSpacing: "2px",
      textTransform: "uppercase",
      marginTop: 2,
    },
    card: {
      background: "rgba(255,255,255,0.04)",
      borderRadius: 16,
      padding: "20px",
      margin: "0 20px 16px",
      border: "1px solid rgba(255,255,255,0.06)",
      backdropFilter: "blur(10px)",
    },
    sessionCard: (color, completed) => ({
      background: completed
        ? `linear-gradient(135deg, ${color}15, ${color}08)`
        : "rgba(255,255,255,0.03)",
      borderRadius: 16,
      padding: "18px 20px",
      margin: "0 20px 12px",
      border: `1px solid ${completed ? color + "40" : "rgba(255,255,255,0.06)"}`,
      cursor: completed ? "default" : "pointer",
      transition: "all 0.2s ease",
      position: "relative",
      overflow: "hidden",
    }),
    btn: (bg = "#E8916E") => ({
      background: bg,
      color: "#fff",
      border: "none",
      borderRadius: 12,
      padding: "14px 28px",
      fontSize: 15,
      fontWeight: 700,
      cursor: "pointer",
      letterSpacing: "0.3px",
      transition: "all 0.2s ease",
      fontFamily: "inherit",
    }),
    btnOutline: {
      background: "transparent",
      color: "#E8916E",
      border: "2px solid #E8916E",
      borderRadius: 12,
      padding: "12px 24px",
      fontSize: 14,
      fontWeight: 700,
      cursor: "pointer",
      fontFamily: "inherit",
    },
    nav: {
      position: "fixed",
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
      width: "100%",
      maxWidth: 480,
      background: "rgba(22, 33, 62, 0.95)",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      display: "flex",
      justifyContent: "space-around",
      padding: "12px 0 20px",
      backdropFilter: "blur(20px)",
      zIndex: 100,
    },
    navBtn: (active) => ({
      background: "none",
      border: "none",
      color: active ? "#E8916E" : "#555570",
      fontSize: 11,
      fontWeight: active ? 700 : 500,
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 4,
      fontFamily: "inherit",
      padding: "4px 16px",
    }),
  };

  // ─── FEEDBACK MODAL ───────────────────────────────────────────────────
  const FeedbackModal = () => {
    const [exerciseFeedback, setExerciseFeedback] = useState(
      feedbackSession?.exercises.map(e => ({ name: e.name, adjustment: "just_right" })) || []
    );
    const [overall, setOverall] = useState("good");
    const [note, setNote] = useState("");

    if (!feedbackSession) return null;

    return (
      <div style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 200,
        display: "flex", alignItems: "flex-end", justifyContent: "center",
      }}>
        <div style={{
          background: "#1E1E38", borderRadius: "24px 24px 0 0", width: "100%", maxWidth: 480,
          maxHeight: "85vh", overflow: "auto", padding: "28px 24px 40px",
        }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Session Feedback</h2>
          <p style={{ color: "#8888A0", fontSize: 14, marginBottom: 20 }}>{feedbackSession.name} — your input shapes next week's program</p>

          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#B0B0C0", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Overall feeling</p>
            <div style={{ display: "flex", gap: 8 }}>
              {[
                { val: "too_easy", label: "Too Easy", emoji: "😴" },
                { val: "good", label: "Just Right", emoji: "💪" },
                { val: "too_hard", label: "Too Hard", emoji: "😵" },
              ].map(o => (
                <button key={o.val} onClick={() => setOverall(o.val)} style={{
                  flex: 1, padding: "12px 8px", borderRadius: 12, border: "2px solid",
                  borderColor: overall === o.val ? "#E8916E" : "rgba(255,255,255,0.08)",
                  background: overall === o.val ? "rgba(232,145,110,0.15)" : "rgba(255,255,255,0.03)",
                  color: "#E8E8ED", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "inherit",
                }}>
                  <span style={{ fontSize: 20, display: "block", marginBottom: 4 }}>{o.emoji}</span>
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#B0B0C0", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Exercise-by-exercise</p>
            {exerciseFeedback.map((ef, i) => (
              <div key={i} style={{ marginBottom: 12, background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: "14px 16px" }}>
                <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{ef.name}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {[
                    { val: "too_heavy", label: "Too Heavy" },
                    { val: "too_light", label: "Too Light" },
                    { val: "too_many_reps", label: "Too Many Reps" },
                    { val: "too_few_reps", label: "Too Few Reps" },
                    { val: "just_right", label: "✓ Good" },
                  ].map(opt => (
                    <button key={opt.val} onClick={() => {
                      const updated = [...exerciseFeedback];
                      updated[i] = { ...updated[i], adjustment: opt.val };
                      setExerciseFeedback(updated);
                    }} style={{
                      padding: "6px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600,
                      border: "1.5px solid",
                      borderColor: ef.adjustment === opt.val ? "#E8916E" : "rgba(255,255,255,0.1)",
                      background: ef.adjustment === opt.val ? "rgba(232,145,110,0.15)" : "transparent",
                      color: ef.adjustment === opt.val ? "#E8916E" : "#8888A0",
                      cursor: "pointer", fontFamily: "inherit",
                    }}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#B0B0C0", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Notes (optional)</p>
            <textarea
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Anything else? e.g., 'Shoulder felt tight on overhead press'"
              style={{
                width: "100%", minHeight: 70, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12, padding: 14, color: "#E8E8ED", fontSize: 14, fontFamily: "inherit", resize: "vertical",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => { setShowFeedbackModal(false); setFeedbackSession(null); }}
              style={{ ...styles.btnOutline, flex: 1 }}>Skip</button>
            <button onClick={() => submitFeedback(feedbackSession.id, { overall, exercises: exerciseFeedback, note, date: new Date().toISOString() })}
              style={{ ...styles.btn(), flex: 2 }}>Save Feedback</button>
          </div>
        </div>
      </div>
    );
  };

  // ─── EXERCISE DETAIL MODAL ────────────────────────────────────────────
  const ExerciseDetailModal = () => {
    if (!showExerciseDetail) return null;
    const ex = showExerciseDetail;
    return (
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
        onClick={() => setShowExerciseDetail(null)}>
        <div style={{ background: "#1E1E38", borderRadius: 20, padding: "28px 24px", maxWidth: 420, width: "100%" }}
          onClick={e => e.stopPropagation()}>
          <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>{ex.name}</h3>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "#B0B0C0", marginBottom: 20 }}>{ex.notes}</p>
          <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
            {ex.weight > 0 && <div style={{ background: "rgba(232,145,110,0.12)", borderRadius: 12, padding: "10px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#E8916E" }}>{formatWeight(ex.weight)}</div>
              <div style={{ fontSize: 11, color: "#8888A0" }}>{ex.unit}</div>
            </div>}
            <div style={{ background: "rgba(123,166,140,0.12)", borderRadius: 12, padding: "10px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#7BA68C" }}>{ex.sets}×{ex.reps}</div>
              <div style={{ fontSize: 11, color: "#8888A0" }}>sets × reps</div>
            </div>
            <div style={{ background: "rgba(107,142,196,0.12)", borderRadius: 12, padding: "10px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#6B8EC4" }}>{ex.rest}s</div>
              <div style={{ fontSize: 11, color: "#8888A0" }}>rest</div>
            </div>
          </div>
          {adjustments[ex.name] && (
            <div style={{ background: "rgba(155,126,189,0.12)", borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontSize: 13, color: "#9B7EBD" }}>
              ⚡ Adjusted from your feedback: {adjustments[ex.name].weightDelta ? `weight ${adjustments[ex.name].weightDelta > 0 ? '+' : ''}${adjustments[ex.name].weightDelta}lb` : ''} {adjustments[ex.name].repsDelta ? `reps ${adjustments[ex.name].repsDelta > 0 ? '+' : ''}${adjustments[ex.name].repsDelta}` : ''}
            </div>
          )}
          <button onClick={() => setShowExerciseDetail(null)} style={{ ...styles.btn(), width: "100%" }}>Got It</button>
        </div>
      </div>
    );
  };

  // ─── HOME SCREEN ──────────────────────────────────────────────────────
  const HomeScreen = () => (
    <div style={{ paddingBottom: 100 }}>
      <div style={styles.topBar}>
        <h1 style={styles.logo}>FORGE</h1>
        <p style={styles.subtitle}>Build Strength, Build You</p>
      </div>

      {/* Week + Phase indicator */}
      <div style={{ ...styles.card, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 13, color: "#8888A0", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Week {currentWeek} of 12</div>
          <div style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>{weekData?.phase} Phase</div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} style={{
              width: i + 1 === currentWeek ? 20 : 6, height: 6, borderRadius: 3,
              background: i + 1 < currentWeek ? "#E8916E" : i + 1 === currentWeek ? "#E8916E" : "rgba(255,255,255,0.1)",
              transition: "all 0.3s",
            }} />
          ))}
        </div>
      </div>

      {/* Streak + Week Progress */}
      <div style={{ display: "flex", gap: 12, margin: "0 20px 16px" }}>
        <div style={{ flex: 1, background: "rgba(232,145,110,0.08)", borderRadius: 14, padding: "16px 18px", border: "1px solid rgba(232,145,110,0.15)" }}>
          <div style={{ fontSize: 32, fontWeight: 900, color: "#E8916E" }}>{streak}</div>
          <div style={{ fontSize: 12, color: "#8888A0", fontWeight: 600 }}>Week Streak 🔥</div>
        </div>
        <div style={{ flex: 1, background: "rgba(123,166,140,0.08)", borderRadius: 14, padding: "16px 18px", border: "1px solid rgba(123,166,140,0.15)" }}>
          <div style={{ fontSize: 32, fontWeight: 900, color: "#7BA68C" }}>{weekCompletedCount}<span style={{ fontSize: 18, fontWeight: 400 }}>/4</span></div>
          <div style={{ fontSize: 12, color: "#8888A0", fontWeight: 600 }}>This Week ✓</div>
        </div>
      </div>

      {/* Progress bar for week */}
      <div style={{ margin: "0 20px 24px" }}>
        <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${(weekCompletedCount / 4) * 100}%`,
            background: weekCompletedCount === 4 ? "linear-gradient(90deg, #7BA68C, #5CC47C)" : "linear-gradient(90deg, #E8916E, #D4637A)",
            borderRadius: 3, transition: "width 0.5s ease",
          }} />
        </div>
        {weekCompletedCount === 4 && (
          <p style={{ fontSize: 13, color: "#7BA68C", fontWeight: 700, marginTop: 8, textAlign: "center" }}>
            🎉 Week {currentWeek} Complete! Amazing work!
          </p>
        )}
      </div>

      {/* Sessions */}
      <div style={{ margin: "0 20px 8px" }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: "#8888A0", textTransform: "uppercase", letterSpacing: 1.5 }}>This Week's Sessions</h2>
      </div>

      {weekData?.sessions.map((session, idx) => {
        const isComplete = !!completions[session.id];
        const hasFeedback = !!feedbackLog[session.id];
        return (
          <div
            key={session.id}
            style={styles.sessionCard(session.color, isComplete)}
            onClick={() => !isComplete && startSession(session)}
          >
            {isComplete && (
              <div style={{ position: "absolute", top: 0, right: 0, background: session.color, borderRadius: "0 16px 0 12px", padding: "6px 14px", fontSize: 11, fontWeight: 800, color: "#fff" }}>
                DONE ✓
              </div>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
                background: `linear-gradient(135deg, ${session.color}30, ${session.color}10)`,
                border: `2px solid ${session.color}40`,
                fontSize: 20, fontWeight: 900, color: session.color,
              }}>
                {String.fromCharCode(65 + idx)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 17, fontWeight: 800 }}>{session.name}</div>
                <div style={{ fontSize: 13, color: "#8888A0", marginTop: 2 }}>
                  {session.exercises.length} exercises · ~25 min
                </div>
              </div>
              {!isComplete && (
                <div style={{ color: session.color, fontSize: 24, fontWeight: 300 }}>›</div>
              )}
            </div>
            {isComplete && completions[session.id]?.duration && (
              <div style={{ marginTop: 10, fontSize: 12, color: "#8888A0" }}>
                Completed in {formatTime(completions[session.id].duration)}
                {hasFeedback && " · Feedback saved ✓"}
              </div>
            )}
            {isComplete && !hasFeedback && (
              <button onClick={(e) => { e.stopPropagation(); setFeedbackSession(session); setShowFeedbackModal(true); }}
                style={{ marginTop: 10, background: "none", border: `1px solid ${session.color}60`, borderRadius: 8, padding: "6px 14px", color: session.color, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                + Add Feedback
              </button>
            )}
          </div>
        );
      })}

      {/* Week navigation */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12, margin: "20px 20px 0" }}>
        <button onClick={() => setCurrentWeek(w => Math.max(1, w - 1))} disabled={currentWeek <= 1}
          style={{ ...styles.btnOutline, opacity: currentWeek <= 1 ? 0.3 : 1, padding: "10px 20px", fontSize: 13 }}>← Prev Week</button>
        <button onClick={() => setCurrentWeek(w => Math.min(12, w + 1))} disabled={currentWeek >= 12}
          style={{ ...styles.btnOutline, opacity: currentWeek >= 12 ? 0.3 : 1, padding: "10px 20px", fontSize: 13 }}>Next Week →</button>
      </div>
    </div>
  );

  // ─── SESSION SCREEN ───────────────────────────────────────────────────
  const SessionScreen = () => {
    if (!activeSession) return null;
    const exercises = activeSession.exercises.map((e, i) => getAdjustedExercise(e, activeSession.id));
    const currentEx = exercises[activeExerciseIdx];
    const allSetsComplete = exercises.every((ex, ei) =>
      Array.from({ length: ex.sets }).every((_, si) => isSetComplete(ei, si))
    );
    const totalSets = exercises.reduce((acc, e) => acc + e.sets, 0);
    const completedSetCount = Object.values(completedSets).filter(Boolean).length;

    return (
      <div style={{ paddingBottom: 100 }}>
        {/* Session header */}
        <div style={{ background: `linear-gradient(135deg, ${activeSession.color}20, transparent)`, padding: "20px 24px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <button onClick={() => { setScreen("home"); setSessionTimerActive(false); }}
              style={{ background: "none", border: "none", color: "#8888A0", fontSize: 14, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
              ← Exit
            </button>
            <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 8, padding: "6px 12px", fontSize: 14, fontWeight: 700, fontFamily: "monospace", color: activeSession.color }}>
              ⏱ {formatTime(sessionTimer)}
            </div>
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 900, margin: 0 }}>{activeSession.name}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
            <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
              <div style={{ height: "100%", width: `${(completedSetCount / totalSets) * 100}%`, background: activeSession.color, borderRadius: 2, transition: "width 0.3s" }} />
            </div>
            <span style={{ fontSize: 12, color: "#8888A0", fontWeight: 600 }}>{completedSetCount}/{totalSets} sets</span>
          </div>
        </div>

        {/* Exercise tabs */}
        <div style={{ display: "flex", gap: 6, padding: "12px 20px", overflowX: "auto" }}>
          {exercises.map((ex, i) => {
            const allDone = Array.from({ length: ex.sets }).every((_, si) => isSetComplete(i, si));
            return (
              <button key={i} onClick={() => setActiveExerciseIdx(i)} style={{
                padding: "8px 14px", borderRadius: 10, border: "none", whiteSpace: "nowrap",
                background: i === activeExerciseIdx ? activeSession.color : allDone ? "rgba(123,166,140,0.15)" : "rgba(255,255,255,0.05)",
                color: i === activeExerciseIdx ? "#fff" : allDone ? "#7BA68C" : "#8888A0",
                fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
              }}>
                {allDone ? "✓ " : ""}{i + 1}
              </button>
            );
          })}
        </div>

        {/* Current exercise */}
        <div style={{ ...styles.card, marginTop: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 4px" }}>{currentEx.name}</h3>
              <div style={{ fontSize: 13, color: "#8888A0" }}>
                {currentEx.sets} sets × {currentEx.reps} {typeof currentEx.reps === "number" && currentEx.reps > 1 ? "reps" : ""}
                {currentEx.weight > 0 && ` · ${formatWeight(currentEx.weight)} ${currentEx.unit}`}
                {currentEx.weight === 0 && currentEx.unit !== "bodyweight" && ` · ${currentEx.unit}`}
              </div>
            </div>
            <button onClick={() => setShowExerciseDetail(currentEx)}
              style={{ background: "rgba(255,255,255,0.06)", border: "none", borderRadius: 10, padding: "8px 14px", color: "#B0B0C0", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
              How-to ℹ️
            </button>
          </div>

          {/* Adjustment notice */}
          {adjustments[currentEx.name] && (
            <div style={{ background: "rgba(155,126,189,0.1)", borderRadius: 10, padding: "8px 12px", marginBottom: 14, fontSize: 12, color: "#9B7EBD", fontWeight: 600 }}>
              ⚡ Adjusted from your feedback
            </div>
          )}

          {/* Set checkboxes */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {Array.from({ length: currentEx.sets }).map((_, si) => (
              <button key={si} onClick={() => {
                toggleSet(activeExerciseIdx, si);
                if (!isSetComplete(activeExerciseIdx, si) && currentEx.rest > 0) {
                  setTimerSeconds(currentEx.rest);
                  setTimerActive(true);
                }
              }} style={{
                width: 64, height: 64, borderRadius: 14, border: "2px solid",
                borderColor: isSetComplete(activeExerciseIdx, si) ? "#7BA68C" : "rgba(255,255,255,0.1)",
                background: isSetComplete(activeExerciseIdx, si) ? "rgba(123,166,140,0.15)" : "rgba(255,255,255,0.03)",
                color: isSetComplete(activeExerciseIdx, si) ? "#7BA68C" : "#8888A0",
                fontSize: 13, fontWeight: 800, cursor: "pointer", fontFamily: "inherit",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              }}>
                {isSetComplete(activeExerciseIdx, si) ? "✓" : `Set ${si + 1}`}
                {!isSetComplete(activeExerciseIdx, si) && (
                  <span style={{ fontSize: 10, fontWeight: 400, marginTop: 2 }}>{currentEx.reps} {typeof currentEx.reps === "number" ? "reps" : ""}</span>
                )}
              </button>
            ))}
          </div>

          {/* Rest timer */}
          {timerActive && (
            <div style={{ marginTop: 16, background: "rgba(107,142,196,0.12)", borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 12, color: "#6B8EC4", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Rest Timer</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#6B8EC4", fontFamily: "monospace" }}>{formatTime(timerSeconds)}</div>
              </div>
              <button onClick={() => { setTimerActive(false); setTimerSeconds(0); }}
                style={{ background: "rgba(107,142,196,0.2)", border: "none", borderRadius: 10, padding: "10px 18px", color: "#6B8EC4", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 13 }}>
                Skip →
              </button>
            </div>
          )}

          {/* Instructions preview */}
          <div style={{ marginTop: 16, padding: "14px 16px", background: "rgba(255,255,255,0.03)", borderRadius: 12, fontSize: 13, color: "#8888A0", lineHeight: 1.6 }}>
            💡 {currentEx.notes?.split('.').slice(0, 2).join('.') + '.'}
          </div>
        </div>

        {/* Navigation between exercises */}
        <div style={{ display: "flex", gap: 12, margin: "0 20px" }}>
          <button onClick={() => setActiveExerciseIdx(i => Math.max(0, i - 1))} disabled={activeExerciseIdx === 0}
            style={{ ...styles.btnOutline, flex: 1, opacity: activeExerciseIdx === 0 ? 0.3 : 1, padding: "12px" }}>← Previous</button>
          {activeExerciseIdx < exercises.length - 1 ? (
            <button onClick={() => setActiveExerciseIdx(i => i + 1)}
              style={{ ...styles.btn(activeSession.color), flex: 1, padding: "12px" }}>Next Exercise →</button>
          ) : (
            <button onClick={completeSession}
              style={{ ...styles.btn(allSetsComplete ? "#7BA68C" : activeSession.color), flex: 2, padding: "12px" }}>
              {allSetsComplete ? "🎉 Complete Session!" : "Finish Session →"}
            </button>
          )}
        </div>
      </div>
    );
  };

  // ─── HISTORY SCREEN ───────────────────────────────────────────────────
  const HistoryScreen = () => {
    const allCompletions = Object.entries(completions).sort((a, b) =>
      new Date(b[1].date) - new Date(a[1].date)
    );
    return (
      <div style={{ paddingBottom: 100 }}>
        <div style={styles.topBar}>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>History</h2>
          <p style={{ fontSize: 13, color: "#8888A0", marginTop: 4 }}>{allCompletions.length} sessions completed</p>
        </div>

        {/* Weekly calendar view */}
        {Array.from({ length: currentWeek }).reverse().map((_w, wi) => {
          const weekNum = currentWeek - wi;
          const weekSessions = WEEK_TEMPLATES[weekNum - 1]?.sessions || [];
          const weekDone = weekSessions.filter(s => completions[s.id]).length;
          return (
            <div key={weekNum} style={{ ...styles.card }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 15, fontWeight: 800 }}>Week {weekNum}</div>
                <div style={{ fontSize: 12, color: weekDone === 4 ? "#7BA68C" : "#8888A0", fontWeight: 700 }}>
                  {weekDone}/4 {weekDone === 4 ? "🎉" : ""}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {weekSessions.map((s, i) => (
                  <div key={s.id} style={{
                    flex: 1, height: 44, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                    background: completions[s.id] ? `linear-gradient(135deg, ${s.color}40, ${s.color}20)` : "rgba(255,255,255,0.04)",
                    border: `1.5px solid ${completions[s.id] ? s.color + "50" : "rgba(255,255,255,0.06)"}`,
                    fontSize: 12, fontWeight: 700, color: completions[s.id] ? s.color : "#555570",
                  }}>
                    {completions[s.id] ? "✓" : String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {allCompletions.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 40px", color: "#555570" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🏋️‍♀️</div>
            <p style={{ fontSize: 15, fontWeight: 600 }}>No sessions yet</p>
            <p style={{ fontSize: 13 }}>Complete your first workout to see your history here!</p>
          </div>
        )}
      </div>
    );
  };

  // ─── PROGRAM SCREEN ───────────────────────────────────────────────────
  const ProgramScreen = () => (
    <div style={{ paddingBottom: 100 }}>
      <div style={styles.topBar}>
        <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Your Program</h2>
        <p style={{ fontSize: 13, color: "#8888A0", marginTop: 4 }}>12-week progressive plan</p>
      </div>

      <div style={styles.card}>
        <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>How It Works</h3>
        <div style={{ fontSize: 13, lineHeight: 1.8, color: "#B0B0C0" }}>
          <p style={{ marginBottom: 12 }}>Your program has <strong style={{ color: "#E8E8ED" }}>3 phases</strong>, each building on the last:</p>
          <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            {[
              { name: "Foundation", weeks: "1–4", desc: "2 sets, 12 reps. Build form & base.", color: "#7BA68C" },
              { name: "Build", weeks: "5–8", desc: "3 sets, 10 reps. More volume.", color: "#6B8EC4" },
              { name: "Strength", weeks: "9–12", desc: "3 sets, 8 reps. Heavier loads.", color: "#9B7EBD" },
            ].map(p => (
              <div key={p.name} style={{ flex: 1, background: `${p.color}12`, borderRadius: 12, padding: 14, border: `1px solid ${p.color}25` }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: p.color }}>{p.name}</div>
                <div style={{ fontSize: 11, color: "#8888A0", marginTop: 2 }}>Wk {p.weeks}</div>
                <div style={{ fontSize: 11, color: "#B0B0C0", marginTop: 6, lineHeight: 1.5 }}>{p.desc}</div>
              </div>
            ))}
          </div>
          <p>Each week, weights increase slightly within phases. Your <strong style={{ color: "#E8E8ED" }}>feedback adjusts future sessions</strong> — if something's too heavy or too light, the program adapts.</p>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>Weekly Split</h3>
        {[
          { label: "A — Upper Push + Core", focus: "Chest, shoulders, triceps, core stability", color: "#E8916E" },
          { label: "B — Lower Body + Core", focus: "Quads, glutes, hamstrings, core anti-rotation", color: "#7BA68C" },
          { label: "C — Upper Pull + Arms", focus: "Back, biceps, posture muscles, grip", color: "#6B8EC4" },
          { label: "D — Full Body + Core Focus", focus: "Compound movements, anti-rotation, plank work", color: "#9B7EBD" },
        ].map(s => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, padding: "10px 14px", background: `${s.color}08`, borderRadius: 10, border: `1px solid ${s.color}15` }}>
            <div style={{ width: 8, height: 38, borderRadius: 4, background: s.color }} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#E8E8ED" }}>{s.label}</div>
              <div style={{ fontSize: 12, color: "#8888A0" }}>{s.focus}</div>
            </div>
          </div>
        ))}
      </div>

      {Object.keys(adjustments).length > 0 && (
        <div style={styles.card}>
          <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>⚡ Active Adjustments</h3>
          <p style={{ fontSize: 12, color: "#8888A0", marginBottom: 12 }}>Based on your feedback, these exercises have been modified:</p>
          {Object.entries(adjustments).map(([name, adj]) => (
            <div key={name} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)", fontSize: 13 }}>
              <span style={{ color: "#B0B0C0" }}>{name}</span>
              <span style={{ color: "#9B7EBD", fontWeight: 700 }}>
                {adj.weightDelta ? `${adj.weightDelta > 0 ? '+' : ''}${adj.weightDelta}lb ` : ''}
                {adj.repsDelta ? `${adj.repsDelta > 0 ? '+' : ''}${adj.repsDelta} reps` : ''}
              </span>
            </div>
          ))}
          <button onClick={() => { setAdjustments({}); }}
            style={{ ...styles.btnOutline, marginTop: 14, width: "100%", fontSize: 12, padding: "10px" }}>Reset All Adjustments</button>
        </div>
      )}
    </div>
  );

  // ─── SETTINGS SCREEN ──────────────────────────────────────────────────
  const SettingsScreen = () => (
    <div style={{ paddingBottom: 100 }}>
      <div style={styles.topBar}>
        <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Settings</h2>
      </div>
      <div style={styles.card}>
        <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>Jump to Week</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <button key={i} onClick={() => { setCurrentWeek(i + 1); setScreen("home"); }}
              style={{
                width: 48, height: 48, borderRadius: 12, border: "2px solid",
                borderColor: currentWeek === i + 1 ? "#E8916E" : "rgba(255,255,255,0.08)",
                background: currentWeek === i + 1 ? "rgba(232,145,110,0.15)" : "rgba(255,255,255,0.03)",
                color: currentWeek === i + 1 ? "#E8916E" : "#8888A0",
                fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
              }}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      <div style={styles.card}>
        <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>Reset Progress</h3>
        <p style={{ fontSize: 13, color: "#8888A0", marginBottom: 16 }}>This will clear all completion data, feedback, and adjustments.</p>
        <button onClick={() => {
          if (confirm("Are you sure? This will reset all progress.")) {
            setCompletions({});
            setFeedbackLog({});
            setAdjustments({});
            setCurrentWeek(1);
          }
        }} style={{ ...styles.btn("#D44"), width: "100%", fontSize: 13 }}>
          Reset Everything
        </button>
      </div>
      <div style={styles.card}>
        <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>About This Program</h3>
        <p style={{ fontSize: 13, color: "#8888A0", lineHeight: 1.7 }}>
          Designed for a 40-year-old woman returning to fitness ~6 months postpartum. 
          Equipment: dumbbells, barbell, bench, resistance bands, stability ball, mat. 
          Focus areas: core strength, posture improvement, arm strength. 
          Starting weights are conservative estimates — use feedback to dial them in. 
          Always prioritize form over weight. If something doesn't feel right, reduce the load.
        </p>
      </div>
    </div>
  );

  // ─── RENDER ───────────────────────────────────────────────────────────
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      <div style={styles.app}>
        {screen === "home" && <HomeScreen />}
        {screen === "session" && <SessionScreen />}
        {screen === "history" && <HistoryScreen />}
        {screen === "program" && <ProgramScreen />}
        {screen === "settings" && <SettingsScreen />}

        {showFeedbackModal && <FeedbackModal />}
        {showExerciseDetail && <ExerciseDetailModal />}

        {screen !== "session" && (
          <div style={styles.nav}>
            <button style={styles.navBtn(screen === "home")} onClick={() => setScreen("home")}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
              Today
            </button>
            <button style={styles.navBtn(screen === "history")} onClick={() => setScreen("history")}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              History
            </button>
            <button style={styles.navBtn(screen === "program")} onClick={() => setScreen("program")}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
              Program
            </button>
            <button style={styles.navBtn(screen === "settings")} onClick={() => setScreen("settings")}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
              Settings
            </button>
          </div>
        )}
      </div>
    </>
  );
}
