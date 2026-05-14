import { useState, useEffect } from "react";

// ─── WARM-UP ─────────────────────────────────────────────────────────────────
const WARMUP_SECTIONS = [
  {
    id: "general",
    title: "Get Warm",
    color: "#8b6f47",
    items: [
      {
        id: "bike",
        name: "5 min easy bike or walk",
        detail: "Very easy pace — you could hold a full conversation. Just raising your body temperature. Don't skip this, it makes everything feel better.",
      },
      {
        id: "leg_swing",
        name: "Leg swings",
        detail: "Hold something for balance. Swing each leg forward and back 10 times, then side to side 10 times. Loosens hips before squatting.",
      },
    ],
  },
  {
    id: "back",
    title: "Lower Back Activation",
    color: "#4a7c59",
    badge: "Your back is sore — do all of these",
    items: [
      {
        id: "cat_cow",
        name: "Cat-cow — 10 slow reps",
        detail: "On hands and knees. Breathe out and round your back toward the ceiling (cat). Breathe in and let your belly drop toward the floor (cow). Go very slowly. This is not a stretch — it's waking up the spine.",
      },
      {
        id: "bird_dog",
        name: "Bird-dog — 6 each side",
        detail: "On hands and knees. Extend your right arm and left leg at the same time. Hold 3 seconds — keep your hips perfectly level. Lower slowly. Repeat other side. This is the single best exercise for lower back stability.",
      },
      {
        id: "glute_bridge",
        name: "Glute bridge — 10 reps, 2 sec hold",
        detail: "On your back, knees bent, feet flat. Push hips to the ceiling and squeeze your glutes hard at the top. Hold 2 seconds. Lower slowly. Weak glutes are the #1 reason lower backs get sore during deadlifts — this wakes them up.",
      },
      {
        id: "dead_bug",
        name: "Dead bug — 6 each side",
        detail: "On your back, arms pointing to ceiling, knees bent at 90°. Press your lower back firmly into the floor — keep it there the whole time. Slowly lower one arm and the opposite leg toward the floor. Bring back. Switch sides. Stop if your lower back lifts.",
      },
    ],
  },
  {
    id: "shoulder",
    title: "Shoulder Rehab",
    color: "#7a4a6b",
    badge: "Impingement — gentle only, no pain",
    items: [
      {
        id: "thoracic",
        name: "Thoracic rotation — 10 each side",
        detail: "Sit on your heels or half-kneel. Put one hand behind your head. Rotate your upper body and reach your elbow toward the ceiling. Don't move your hips. Stiff upper back forces your shoulder to compensate — this directly helps impingement.",
      },
      {
        id: "sleeper",
        name: "Sleeper stretch — 3 × 30 sec holds",
        detail: "Lie on your sore (right) side, elbow at 90°. Use your other hand to gently push your forearm down toward the floor. You should feel a mild stretch in the back of your shoulder. STOP if you feel sharp pain. Tightness in the back of the shoulder capsule is a primary cause of impingement.",
      },
      {
        id: "wall_slide",
        name: "Wall slides — 2 × 10 reps",
        detail: "Stand with your back flat against a wall. Raise arms to a W shape, elbows and wrists touching the wall. Slide arms slowly up to a Y. Keep contact with the wall the whole way. You'll feel this in your shoulder blades — that's exactly what you want. Trains the muscles that create space in the shoulder joint.",
      },
      {
        id: "band_pull",
        name: "Band pull-aparts — 2 × 15 reps",
        detail: "Hold a light resistance band at shoulder height, hands just wider than shoulders. Pull the band apart until it touches your chest. Squeeze your shoulder blades together and hold 2 seconds. Lower slowly. Use a very light band — this is rehab, not a workout.",
      },
      {
        id: "ext_rot",
        name: "Band external rotation — 2 × 12 each side",
        detail: "Hold the band at your side, elbow bent 90°, upper arm tucked against your ribs. Rotate your forearm outward — away from your body. Hold 1 second. Return slowly. This directly strengthens the rotator cuff muscles that are most likely weak with your impingement. Right side is priority.",
      },
    ],
  },
];

// ─── EXERCISES ────────────────────────────────────────────────────────────────
const EXERCISES = [
  {
    id: "goblet",
    name: "Goblet Squat",
    sets: 3,
    reps: "10 reps",
    weight: "8–12kg dumbbell",
    rest: "90 sec",
    injury: null,
    setup: "Pick up one dumbbell. Hold it vertically at your chest with both hands. That's your setup.",
    cue: "Feet shoulder-width, toes slightly out. Squat down until elbows touch the inside of your knees. Keep your chest up the whole way. Drive through your heels to stand. Lower for 3 seconds, stand with intent.",
    why: "Keeps your torso upright so there's almost no stress on your lower back. The front load actually teaches you the right squat pattern.",
    flag: null,
  },
  {
    id: "rdl",
    name: "Dumbbell Romanian Deadlift",
    sets: 3,
    reps: "10 reps",
    weight: "2 × 10–12kg dumbbells",
    rest: "2 min",
    injury: "back",
    setup: "Two light dumbbells. Stand holding them in front of your thighs. No barbell, no trap bar — not yet.",
    cue: "Soft bend in your knees — keep them there the whole time. Push your hips back (not down) and let the dumbbells slide down your legs. Lower until you feel a pull in your hamstrings — usually mid-shin. Drive your hips forward to stand. Your back stays flat the entire movement.",
    why: "Replaced the trap bar deadlift. This version keeps the load light and close to your body, takes axial compression completely off your spine, and teaches the hip hinge pattern your body needs before going heavier.",
    flag: "Swap for trap bar deadlift — back needs to rebuild first",
  },
  {
    id: "band_press",
    name: "Resistance Band Chest Press",
    sets: 3,
    reps: "12 reps",
    weight: "Light band — zero shoulder pain",
    rest: "90 sec",
    injury: "shoulder",
    setup: "Anchor a band behind you at chest height. Step forward to create tension. No weight, no bar — shoulder needs to calm down first.",
    cue: "Stand tall, core tight. Press both hands forward until arms are straight. Lower slowly for 3 seconds. The movement should feel like pushing a door open. Stop immediately if you feel shoulder pain — not tightness, actual pain.",
    why: "Replaced the landmine press. Your shoulder is too irritated right now for any real load through it. This keeps the pressing pattern alive with almost no stress on the joint while it settles.",
    flag: "Swap for landmine press — shoulder impingement needs 2–4 weeks to calm",
  },
  {
    id: "cable_row",
    name: "Cable Row",
    sets: 3,
    reps: "10 reps",
    weight: "20–25kg",
    rest: "90 sec",
    injury: null,
    setup: "Seated cable machine, neutral grip handle (palms facing each other). Sit tall with a slight lean forward at the start.",
    cue: "Pull the handle to your lower chest. Squeeze your shoulder blades together at the end — hold 1 second. Lower slowly (3 seconds). Don't rock your torso back and forth. This is a shoulder blade exercise as much as a back exercise.",
    why: "Pulling work is actually therapeutic for shoulder impingement — it strengthens the muscles that pull the shoulder blade back and down, creating more space in the joint. Keep the weight conservative.",
    flag: null,
  },
  {
    id: "lunge",
    name: "Reverse Lunge",
    sets: 3,
    reps: "8 each side",
    weight: "Bodyweight only for now",
    rest: "90 sec",
    injury: null,
    setup: "No equipment. Find space to step back. Hands on hips or in front for balance.",
    cue: "Step one foot back, lower your back knee toward the floor — don't let it slam down. Front knee stays over your ankle. Push through your front heel to return. Keep your torso upright. Do all reps on one side, then switch.",
    why: "Single-leg work fixes imbalances and trains glute stability — which directly protects both your lower back and your IT band. Bodyweight only until your back settles.",
    flag: null,
  },
  {
    id: "carry",
    name: "Farmer's Carry",
    sets: 3,
    reps: "20m walk",
    weight: "2 × 14–16kg dumbbells",
    rest: "90 sec",
    injury: null,
    setup: "Two dumbbells from the rack. Find a clear 20m stretch or walk laps.",
    cue: "Pick up both dumbbells. Stand tall — shoulders back, chest up, core braced. Walk slowly and deliberately. Don't lean to either side or let your shoulders hunch forward. Put them down with control.",
    why: "One of the best exercises for lower back rehab — it strengthens your core and spinal stabilisers without any spinal flexion or compression. Also builds grip and posture.",
    flag: null,
  },
];

// ─── STORAGE ──────────────────────────────────────────────────────────────────
const KEY = "simplegym_v2";
function load() {
  try { const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : { sessions: [] }; }
  catch { return { sessions: [] }; }
}
function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} }
function todayStr() {
  return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [data, setData]           = useState(load);
  const [screen, setScreen]       = useState("home");
  const [wuDone, setWuDone]       = useState({});
  const [exDone, setExDone]       = useState({});
  const [expanded, setExpanded]   = useState(null);
  const [weights, setWeights]     = useState({});

  useEffect(() => { save(data); }, [data]);

  const sessions   = data.sessions || [];
  const lastSesh   = sessions[sessions.length - 1];
  const wuItems    = WARMUP_SECTIONS.flatMap(s => s.items);
  const wuCount    = wuItems.filter(i => wuDone[i.id]).length;
  const exCount    = EXERCISES.filter(e => exDone[e.id]).length;

  function finishSession() {
    const log = {
      date: todayStr(),
      exercises: EXERCISES.map(ex => ({
        name: ex.name,
        weight: weights[ex.id] || ex.weight,
        done: !!exDone[ex.id],
      })),
    };
    setData(prev => ({ ...prev, sessions: [...(prev.sessions || []), log] }));
    setScreen("done");
  }

  function resetAll() {
    setWuDone({}); setExDone({}); setExpanded(null); setWeights({});
    setScreen("home");
  }

  // ── palette ──
  const BG   = "#f5f3ee";
  const CARD = "#ffffff";
  const INK  = "#1c1c1a";
  const DIM  = "#7a7a6a";
  const GRN  = "#2e5e38";
  const LITE = "#eaf2ec";

  const ss = {
    page: { minHeight:"100vh", background:BG, fontFamily:"'DM Mono','Courier New',monospace", color:INK, paddingBottom:80 },
  };

  const Tag = ({ children, color }) => (
    <span style={{ background:color+"18", color, fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:20, letterSpacing:".07em", display:"inline-block" }}>
      {children}
    </span>
  );

  const Header = ({ title, sub, back }) => (
    <div style={{ background:GRN, padding:"16px 18px 14px", position:"sticky", top:0, zIndex:10 }}>
      <div style={{ maxWidth:520, margin:"0 auto" }}>
        {back && <button onClick={back} style={{ background:"none", border:"none", color:"#9dc49f", fontSize:11, cursor:"pointer", marginBottom:6, padding:0, letterSpacing:".05em" }}>← BACK</button>}
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:800, color:"#fff", letterSpacing:"-.3px" }}>{title}</div>
        {sub && <div style={{ fontSize:10, color:"#9dc49f", marginTop:3, letterSpacing:".06em" }}>{sub}</div>}
      </div>
    </div>
  );

  const ProgressBar = ({ count, total, color }) => (
    <div style={{ background:"#deded6", height:3 }}>
      <div style={{ width:`${total>0?(count/total)*100:0}%`, height:"100%", background:color||GRN, transition:"width .3s ease" }}/>
    </div>
  );

  // ════ HOME ════════════════════════════════════════════════════════════════
  if (screen === "home") return (
    <div style={ss.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Playfair+Display:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        button{cursor:pointer;font-family:'DM Mono',monospace}
        @keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .r{animation:rise .28s ease forwards}
      `}</style>

      <div style={{ background:GRN, padding:"32px 18px 26px" }}>
        <div style={{ maxWidth:520, margin:"0 auto" }}>
          <div style={{ fontSize:10, color:"#9dc49f", letterSpacing:".1em", marginBottom:10 }}>YOUR GYM PLAN</div>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:800, color:"#fff", lineHeight:1.15, marginBottom:12 }}>
            Build it<br/>slowly.
          </div>
          <div style={{ fontSize:11, color:"#9dc49f", lineHeight:1.8 }}>
            6 exercises · ~45 min · 3×/week<br/>
            Modified for your back + shoulder
          </div>
        </div>
      </div>

      <div style={{ maxWidth:520, margin:"0 auto", padding:"18px 15px" }}>

        {/* Injury notice */}
        <div className="r" style={{ background:"#fdf5e8", border:"1px solid #e8c87a", borderRadius:12, padding:"13px 15px", marginBottom:14 }}>
          <div style={{ fontSize:10, color:"#b07a20", fontWeight:700, letterSpacing:".08em", marginBottom:6 }}>⚠ ACTIVE MODIFICATIONS</div>
          <div style={{ fontSize:12, color:"#7a5a20", lineHeight:1.75 }}>
            <strong>Lower back:</strong> Trap bar deadlift → Dumbbell RDL at light weight.<br/>
            <strong>Right shoulder:</strong> Pressing → Band press only until pain-free.<br/>
            Rebuild the pattern. Add load when it feels easy, not before.
          </div>
        </div>

        {/* Last session */}
        {lastSesh && (
          <div className="r" style={{ background:LITE, border:`1px solid ${GRN}35`, borderRadius:12, padding:"13px 15px", marginBottom:14 }}>
            <div style={{ fontSize:10, color:GRN, fontWeight:700, letterSpacing:".08em", marginBottom:4 }}>LAST SESSION</div>
            <div style={{ fontSize:13, color:INK }}>{lastSesh.date}</div>
            <div style={{ fontSize:11, color:DIM, marginTop:3 }}>
              {lastSesh.exercises.filter(e=>e.done).length}/{lastSesh.exercises.length} exercises completed
            </div>
          </div>
        )}

        {/* Start */}
        <button className="r" onClick={() => setScreen("warmup")} style={{
          width:"100%", padding:"17px", borderRadius:13, border:"none",
          background:GRN, color:"#fff", fontWeight:700, fontSize:15,
          letterSpacing:".05em", marginBottom:12,
          boxShadow:"0 4px 22px rgba(46,94,56,.28)",
        }}>
          START SESSION →
        </button>

        {/* Plan overview */}
        <div className="r" style={{ background:CARD, borderRadius:13, padding:"15px", border:"1px solid #e4e4da", marginBottom:12 }}>
          <div style={{ fontSize:10, color:DIM, fontWeight:700, letterSpacing:".08em", marginBottom:12 }}>TODAY'S PLAN</div>
          {[
            { n:"01", label:"Warm-Up", detail:"Back activation + shoulder rehab · 12 min", col:"#8b6f47" },
            { n:"02", label:"Workout", detail:"6 compound exercises · ~35 min", col:GRN },
          ].map(s => (
            <div key={s.n} style={{ display:"flex", alignItems:"center", gap:14, marginBottom:10 }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:800, color:s.col, width:28 }}>{s.n}</div>
              <div>
                <div style={{ fontSize:13, fontWeight:500 }}>{s.label}</div>
                <div style={{ fontSize:10, color:DIM, marginTop:1 }}>{s.detail}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Session log */}
        {sessions.length > 0 && (
          <div className="r" style={{ background:CARD, borderRadius:13, padding:"15px", border:"1px solid #e4e4da" }}>
            <div style={{ fontSize:10, color:DIM, fontWeight:700, letterSpacing:".08em", marginBottom:10 }}>PAST SESSIONS</div>
            {sessions.slice(-6).reverse().map((s, i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", fontSize:11, paddingBottom:7, marginBottom:7, borderBottom: i < Math.min(sessions.length,6)-1 ? "1px solid #f0f0e6" : "none" }}>
                <span style={{ color:INK }}>{s.date}</span>
                <span style={{ color: s.exercises.filter(e=>e.done).length === s.exercises.length ? GRN : DIM }}>
                  {s.exercises.filter(e=>e.done).length}/{s.exercises.length} done
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // ════ WARM-UP ══════════════════════════════════════════════════════════════
  if (screen === "warmup") return (
    <div style={ss.page}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Playfair+Display:wght@700;800&display=swap');*{box-sizing:border-box;margin:0;padding:0}button{cursor:pointer;font-family:'DM Mono',monospace}@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}.r{animation:rise .22s ease forwards}`}</style>
      <Header title="Warm-Up" sub={`${wuCount} OF ${wuItems.length} DONE`} back={() => setScreen("home")} />
      <ProgressBar count={wuCount} total={wuItems.length} color="#8b6f47" />

      <div style={{ maxWidth:520, margin:"0 auto", padding:"16px 15px" }}>
        <div style={{ fontSize:11, color:DIM, marginBottom:16, lineHeight:1.75 }}>
          Don't rush this. The shoulder and back sections are the most important part of your whole session right now.
        </div>

        {WARMUP_SECTIONS.map((section, si) => (
          <div key={section.id} className="r" style={{ animationDelay:`${si*0.06}s`, marginBottom:16 }}>
            {/* Section label */}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:3, height:16, borderRadius:2, background:section.color }}/>
                <div style={{ fontSize:11, fontWeight:700, color:section.color, letterSpacing:".07em" }}>{section.title.toUpperCase()}</div>
              </div>
              {section.badge && (
                <Tag color={section.color}>{section.badge}</Tag>
              )}
            </div>

            {section.items.map((item, ii) => {
              const done  = !!wuDone[item.id];
              const isExp = expanded === item.id;
              return (
                <div key={item.id} style={{
                  background: done ? section.color+"12" : CARD,
                  border:`1px solid ${done ? section.color+"40" : "#e4e4da"}`,
                  borderRadius:11, marginBottom:6, overflow:"hidden",
                  animationDelay:`${(si*4+ii)*0.04}s`,
                }}>
                  <div style={{ display:"flex", alignItems:"center", gap:11, padding:"13px 13px", cursor:"pointer" }}
                    onClick={() => setExpanded(isExp ? null : item.id)}>
                    <div onClick={e=>{ e.stopPropagation(); setWuDone(p=>({...p,[item.id]:!p[item.id]})); }}
                      style={{
                        width:24, height:24, borderRadius:6, flexShrink:0,
                        background: done ? section.color : "#f0efe8",
                        border:`2px solid ${done ? section.color : "#ccccc0"}`,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        fontSize:12, transition:"all .14s",
                      }}>
                      {done && <span style={{ color:"#fff", fontWeight:700 }}>✓</span>}
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:12, fontWeight:500, color: done ? section.color : INK, textDecoration: done?"line-through":"none" }}>
                        {item.name}
                      </div>
                    </div>
                    <span style={{ fontSize:9, color:DIM }}>{isExp?"▲":"▼"}</span>
                  </div>
                  {isExp && (
                    <div style={{ padding:"0 13px 13px 48px", fontSize:12, color:"#4a4a3a", lineHeight:1.75 }}>
                      {item.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}

        <div style={{ background:"#fdf5e8", border:"1px solid #e8c87a", borderRadius:11, padding:"11px 13px", marginBottom:14, fontSize:11, color:"#7a5a20", lineHeight:1.7 }}>
          <strong>Shoulder reminder:</strong> During the shoulder section — if anything causes pain (not just tightness), skip it or reduce range. You're rehabbing, not training.
        </div>

        <button onClick={() => setScreen("workout")} style={{
          width:"100%", padding:"15px", borderRadius:12, border:"none",
          background: wuCount === wuItems.length ? GRN : "#b8b8a8",
          color: wuCount === wuItems.length ? "#fff" : "#888",
          fontWeight:700, fontSize:13, letterSpacing:".05em", transition:"all .2s",
        }}>
          {wuCount === wuItems.length ? "START WORKOUT →" : `START WORKOUT (${wuCount}/${wuItems.length} warm-up done)`}
        </button>
      </div>
    </div>
  );

  // ════ WORKOUT ═════════════════════════════════════════════════════════════
  if (screen === "workout") return (
    <div style={ss.page}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Playfair+Display:wght@700;800&display=swap');*{box-sizing:border-box;margin:0;padding:0}button{cursor:pointer;font-family:'DM Mono',monospace}@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}.r{animation:rise .22s ease forwards}`}</style>
      <Header title="Workout" sub={`${exCount} OF ${EXERCISES.length} DONE`} back={() => setScreen("warmup")} />
      <ProgressBar count={exCount} total={EXERCISES.length} />

      <div style={{ maxWidth:520, margin:"0 auto", padding:"16px 15px" }}>
        <div style={{ fontSize:11, color:DIM, marginBottom:14, lineHeight:1.75 }}>
          Lower every rep for 2–3 seconds. Lift with intent. Rest fully. Stop if anything hurts.
        </div>

        {EXERCISES.map((ex, i) => {
          const done  = !!exDone[ex.id];
          const isExp = expanded === "ex_"+ex.id;
          const injColor = ex.injury === "back" ? "#4a7c59" : ex.injury === "shoulder" ? "#7a4a6b" : null;

          return (
            <div key={ex.id} className="r" style={{ animationDelay:`${i*0.05}s`,
              background: done ? LITE : CARD,
              border:`1px solid ${done ? GRN+"50" : "#e4e4da"}`,
              borderRadius:14, marginBottom:10, overflow:"hidden",
            }}>
              {/* Collapsed / header */}
              <div style={{ padding:"15px 13px", cursor:"pointer", display:"flex", alignItems:"flex-start", gap:12 }}
                onClick={() => setExpanded(isExp ? null : "ex_"+ex.id)}>
                {/* Number badge */}
                <div style={{
                  width:30, height:30, borderRadius:8, flexShrink:0, marginTop:1,
                  background: done ? GRN : "#f0efe8",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontFamily:"'Playfair Display',serif", fontWeight:800, fontSize:14,
                  color: done ? "#fff" : GRN,
                }}>
                  {done ? "✓" : i+1}
                </div>

                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:7, flexWrap:"wrap", marginBottom:5 }}>
                    <div style={{ fontSize:14, fontWeight:500, color: done ? "#5a8a5a" : INK }}>{ex.name}</div>
                    {ex.flag && <Tag color={injColor}>{ex.injury === "back" ? "BACK MOD" : "SHOULDER MOD"}</Tag>}
                  </div>
                  {/* Always-visible key info */}
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                    <Tag color={GRN}>{ex.sets} sets × {ex.reps}</Tag>
                    <Tag color="#8b6f47">{ex.weight}</Tag>
                    <Tag color="#5a7a8a">Rest {ex.rest}</Tag>
                  </div>
                </div>
                <span style={{ fontSize:9, color:DIM, marginTop:6 }}>{isExp?"▲":"▼"}</span>
              </div>

              {/* Expanded content */}
              {isExp && (
                <div style={{ padding:"0 13px 15px 55px" }}>
                  {/* Modification note */}
                  {ex.flag && (
                    <div style={{ background:injColor+"12", border:`1px solid ${injColor}30`, borderRadius:8, padding:"9px 11px", marginBottom:12, fontSize:11, color:injColor, lineHeight:1.65 }}>
                      {ex.flag}
                    </div>
                  )}

                  {/* Setup */}
                  <div style={{ marginBottom:10 }}>
                    <div style={{ fontSize:9, color:"#8b6f47", fontWeight:700, letterSpacing:".08em", marginBottom:4 }}>SETUP</div>
                    <div style={{ fontSize:12, color:"#4a4a3a", lineHeight:1.7 }}>{ex.setup}</div>
                  </div>

                  {/* How to */}
                  <div style={{ marginBottom:10 }}>
                    <div style={{ fontSize:9, color:GRN, fontWeight:700, letterSpacing:".08em", marginBottom:4 }}>HOW TO DO IT</div>
                    <div style={{ fontSize:12, color:"#4a4a3a", lineHeight:1.75 }}>{ex.cue}</div>
                  </div>

                  {/* Why */}
                  <div style={{ marginBottom:14 }}>
                    <div style={{ fontSize:9, color:DIM, fontWeight:700, letterSpacing:".08em", marginBottom:4 }}>WHY THIS EXERCISE</div>
                    <div style={{ fontSize:11, color:DIM, lineHeight:1.75 }}>{ex.why}</div>
                  </div>

                  {/* Weight input */}
                  <div style={{ marginBottom:12 }}>
                    <div style={{ fontSize:9, color:DIM, fontWeight:700, letterSpacing:".08em", marginBottom:6 }}>LOG WEIGHT USED (optional)</div>
                    <input
                      type="text"
                      placeholder={ex.weight}
                      value={weights[ex.id]||""}
                      onChange={e => setWeights(p=>({...p,[ex.id]:e.target.value}))}
                      onClick={e=>e.stopPropagation()}
                      style={{ width:"100%", padding:"9px 11px", borderRadius:8, border:"1px solid #d4d4c8", background:"#fafaf5", fontSize:12, fontFamily:"'DM Mono',monospace", color:INK, outline:"none" }}
                    />
                  </div>

                  {/* Mark done */}
                  <button
                    onClick={e=>{ e.stopPropagation(); setExDone(p=>({...p,[ex.id]:!p[ex.id]})); setExpanded(null); }}
                    style={{
                      width:"100%", padding:"11px", borderRadius:9, border:"none",
                      background: done ? "#e4e4da" : GRN,
                      color: done ? DIM : "#fff",
                      fontWeight:700, fontSize:12, letterSpacing:".04em",
                    }}>
                    {done ? "MARK INCOMPLETE" : "DONE ✓"}
                  </button>
                </div>
              )}

              {/* Quick-tap when collapsed */}
              {!isExp && (
                <div style={{ padding:"0 13px 12px 55px" }}>
                  <button
                    onClick={e=>{ e.stopPropagation(); setExDone(p=>({...p,[ex.id]:!p[ex.id]})); }}
                    style={{
                      padding:"6px 13px", borderRadius:7,
                      border:`1px solid ${done ? GRN+"50" : "#d4d4c8"}`,
                      background: done ? LITE : "#f8f8f2",
                      color: done ? GRN : DIM,
                      fontWeight:700, fontSize:9, letterSpacing:".06em",
                    }}>
                    {done ? "✓ DONE" : "TAP WHEN DONE"}
                  </button>
                </div>
              )}
            </div>
          );
        })}

        <button onClick={finishSession} style={{
          width:"100%", padding:"15px", borderRadius:12, border:"none", marginTop:6,
          background: exCount > 0 ? GRN : "#b8b8a8",
          color: exCount > 0 ? "#fff" : "#888",
          fontWeight:700, fontSize:13, letterSpacing:".05em",
          boxShadow: exCount > 0 ? "0 4px 18px rgba(46,94,56,.25)" : "none",
        }}>
          FINISH SESSION →
        </button>
      </div>
    </div>
  );

  // ════ DONE ════════════════════════════════════════════════════════════════
  if (screen === "done") return (
    <div style={{ ...ss.page, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"100vh", padding:"40px 18px", textAlign:"center" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Playfair+Display:wght@700;800&display=swap');*{box-sizing:border-box;margin:0;padding:0}button{cursor:pointer;font-family:'DM Mono',monospace}@keyframes pop{0%{transform:scale(.8);opacity:0}70%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}.pop{animation:pop .35s ease forwards}`}</style>

      <div className="pop" style={{ maxWidth:420, width:"100%" }}>
        <div style={{ fontSize:52, marginBottom:14 }}>💪</div>
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:30, fontWeight:800, color:GRN, marginBottom:8 }}>
          Good session.
        </div>
        <div style={{ fontSize:12, color:DIM, marginBottom:6, lineHeight:1.75 }}>
          {exCount} of {EXERCISES.length} exercises completed.
        </div>
        <div style={{ fontSize:11, color:DIM, marginBottom:28, lineHeight:1.75 }}>
          Rest 48 hours before the next session.<br/>
          Consistency matters far more than intensity right now.
        </div>

        {/* Recovery reminder */}
        <div style={{ background:"#fdf5e8", border:"1px solid #e8c87a", borderRadius:13, padding:"14px 16px", marginBottom:14, textAlign:"left" }}>
          <div style={{ fontSize:10, color:"#b07a20", fontWeight:700, letterSpacing:".08em", marginBottom:8 }}>BETWEEN SESSIONS</div>
          <div style={{ fontSize:11, color:"#7a5a20", lineHeight:1.8 }}>
            <strong>Lower back:</strong> Light walking daily helps more than rest. Avoid sitting for hours straight.<br/><br/>
            <strong>Shoulder:</strong> Continue the sleeper stretch and band external rotations on rest days. 2–4 weeks of this before adding pressing load.
          </div>
        </div>

        {/* Next session note */}
        <div style={{ background:LITE, border:`1px solid ${GRN}35`, borderRadius:13, padding:"14px 16px", marginBottom:20, textAlign:"left" }}>
          <div style={{ fontSize:10, color:GRN, fontWeight:700, letterSpacing:".08em", marginBottom:8 }}>NEXT SESSION — PROGRESSION</div>
          <div style={{ fontSize:11, color:"#3a5a3a", lineHeight:1.8 }}>
            If the <strong>dumbbell RDL</strong> felt easy and your back was fine — add 2kg next time.<br/><br/>
            Everything else stays the same until you've done 3 sessions pain-free. Then start nudging weights up one exercise at a time.
          </div>
        </div>

        <button onClick={resetAll} style={{
          width:"100%", padding:"15px", borderRadius:12, border:"none",
          background:GRN, color:"#fff",
          fontWeight:700, fontSize:13, letterSpacing:".05em",
          boxShadow:"0 4px 18px rgba(46,94,56,.25)",
        }}>
          BACK TO HOME
        </button>
      </div>
    </div>
  );
}
