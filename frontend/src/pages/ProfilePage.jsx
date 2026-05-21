import { useState, useEffect } from "react";
import { GOOGLE_FONTS, STYLES } from "../styles";
import {
  getMyProfile,
  updateProfileFull,
  uploadAvatar,
  getPosts
} from "../services/api";
import NavBar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// 1. MOVE STYLES TO THE TOP (Fixes ReferenceError)
const PROFILE_STYLES = `
    .profile-page { padding-top: 66px; min-height: 100vh; }
    .profile-cover { height: 220px; position: relative; overflow: hidden; background: linear-gradient(135deg, #0d0d1f 0%, #111130 40%, #0a0a18 100%); }
    .profile-cover-inner { position: absolute; inset: 0; background: radial-gradient(ellipse 60% 80% at 20% 50%, rgba(124,111,255,0.18) 0%, transparent 60%), radial-gradient(ellipse 50% 70% at 80% 40%, rgba(232,197,71,0.12) 0%, transparent 55%); }
    .profile-cover-grid { position: absolute; inset: 0; opacity: 0.04; background-image: linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px); background-size: 48px 48px; }
    .profile-header { display: flex; align-items: flex-start; gap: 28px; padding: 0 0 32px; margin-top: -56px; position: relative; flex-wrap: wrap; }
    .profile-avatar-wrap { position: relative; flex-shrink: 0; }
    .profile-avatar { width: 110px; height: 110px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 36px; font-weight: 700; color: #fff; border: 3px solid var(--bg); box-shadow: 0 8px 32px rgba(0,0,0,0.5); position: relative; z-index: 1; text-shadow: 0 2px 8px rgba(0,0,0,0.4); }
    .profile-avatar-ring { position: absolute; inset: -5px; border-radius: 50%; border: 1.5px solid rgba(232,197,71,0.35); animation: spin 8s linear infinite; background: conic-gradient(from 0deg, transparent 70%, rgba(232,197,71,0.4) 100%); }
    .profile-info { flex: 1; min-width: 260px; padding-top: 60px; }
    .profile-name-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 6px; }
    .profile-name { font-family: var(--font-display); font-size: 30px; font-weight: 700; letter-spacing: -0.025em; color: var(--text); }
    .profile-badge { font-family: var(--font-mono); font-size: 9.5px; padding: 2px 9px; border-radius: 20px; border: 1px solid; font-weight: 600; letter-spacing: 0.06em; }
    .profile-handle-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; font-size: 13px; color: var(--text-muted); }
    .profile-handle { color: var(--accent2); font-family: var(--font-mono); font-size: 12.5px; }
    .profile-role { font-family: var(--font-mono); font-size: 11px; color: var(--accent); letter-spacing: 0.06em; text-transform: uppercase; }
    .profile-sep { color: var(--text-subtle); }
    .profile-location { display: flex; align-items: center; gap: 4px; font-size: 12.5px; }
    .profile-bio { font-size: 14px; color: var(--text-muted); line-height: 1.72; max-width: 560px; margin-bottom: 14px; }
    .profile-links { display: flex; gap: 16px; flex-wrap: wrap; }
    .profile-link { display: flex; align-items: center; gap: 5px; font-size: 12.5px; color: var(--text-muted); text-decoration: none; transition: color .18s; cursor: pointer; font-family: var(--font-mono); }
    .profile-link:hover { color: var(--accent); }
    .profile-actions { display: flex; align-items: center; gap: 8px; padding-top: 68px; flex-shrink: 0; }
    .btn-follow-profile { background: var(--accent); color: #000; border: none; font-family: var(--font-body); font-weight: 600; font-size: 13.5px; padding: 9px 22px; border-radius: 100px; cursor: pointer; transition: var(--transition); letter-spacing: -0.01em; }
    .btn-follow-profile:hover { transform: translateY(-1px); box-shadow: 0 8px 24px var(--accent-glow); }
    .btn-follow-profile.following { background: transparent; color: var(--text-muted); border: 1px solid var(--border2); }
    .btn-follow-profile.following:hover { border-color: var(--accent3); color: var(--accent3); }
    .btn-message { background: transparent; color: var(--text-muted); border: 1px solid var(--border2); font-family: var(--font-body); font-size: 13.5px; padding: 9px 18px; border-radius: 100px; cursor: pointer; display: flex; align-items: center; gap: 7px; transition: var(--transition); }
    .btn-message:hover { border-color: var(--accent2); color: var(--accent2); }
    .btn-edit-profile { background: transparent; color: var(--text-muted); border: 1px solid var(--border); width: 38px; height: 38px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: var(--transition); }
    .btn-edit-profile:hover { border-color: var(--border2); color: var(--text); }
    .profile-stats-strip { display: flex; gap: 0; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; margin-bottom: 32px; }
    .profile-stat-item { flex: 1; padding: 18px 20px; text-align: center; border-right: 1px solid var(--border); cursor: pointer; transition: background .18s; }
    .profile-stat-item:last-child { border-right: none; }
    .profile-stat-item:hover { background: var(--surface2); }
    .profile-stat-val { font-family: var(--font-display); font-size: 22px; font-weight: 700; letter-spacing: -0.02em; color: var(--text); line-height: 1; }
    .profile-stat-lbl { font-family: var(--font-mono); font-size: 9.5px; color: var(--text-muted); letter-spacing: .08em; text-transform: uppercase; margin-top: 5px; }
    .profile-tabs { display: flex; gap: 2px; border-bottom: 1px solid var(--border); margin-bottom: 32px; }
    .profile-tab { background: none; border: none; padding: 10px 20px 14px; font-family: var(--font-body); font-size: 14px; font-weight: 500; cursor: pointer; color: var(--text-muted); position: relative; transition: color .2s; letter-spacing: -0.01em; }
    .profile-tab:hover { color: var(--text); }
    .profile-tab.active { color: var(--text); }
    .profile-tab.active::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: var(--accent); border-radius: 2px 2px 0 0; }
    .profile-two-col { display: grid; grid-template-columns: 1fr 300px; gap: 28px; align-items: start; }
    @media (max-width: 960px) { .profile-two-col { grid-template-columns: 1fr; } }
    .profile-content { padding-bottom: 60px; }
    .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(6px); z-index: 1000; }
    .modal { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); width: min(700px, 92vw); max-height: 90vh; overflow-y: auto; background: #0f0f1f; border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 28px; z-index: 1001; box-shadow: 0 30px 80px rgba(0,0,0,0.6); }
    .modal-title { font-size: 22px; font-weight: 700; margin-bottom: 20px; color: #fff; }
    .modal-close { position: absolute; top: 14px; right: 14px; width: 36px; height: 36px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.1); background: transparent; color: white; cursor: pointer; }
    .modal-form { display: flex; flex-direction: column; gap: 16px; }
    .modal-input, .modal-textarea { width: 100%; padding: 10px 12px; border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; outline: none; }
    .btn-publish { margin-top: 10px; padding: 12px; border-radius: 10px; background: #7c6fff; color: white; font-weight: 600; border: none; cursor: pointer; transition: 0.2s; }
    .btn-publish:hover { transform: translateY(-2px); background: #6a5df0; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
`;

const TABS = ["Stories", "Liked", "About"];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Stories");
  const [likedPosts, setLikedPosts] = useState(new Set([1, 3]));
  const [following, setFollowing] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [myPosts, setMyPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [userRes, postsRes] = await Promise.all([
          getMyProfile(),
          getPosts(),
        ]);

        const userData = userRes.data;
        setProfile(userData);

        const allPosts = postsRes.data?.posts || postsRes.data || [];

        // FILTER: Only keep posts where the author matches the logged-in user
        const userStories = allPosts.filter(post => post.authorId === userData.id);

        setPosts(allPosts);     
        setMyPosts(userStories); 
      } catch (err) {
        console.error("Error loading profile content:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const toggleLike = (id) =>
    setLikedPosts(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  if (loading || !profile) {
    return <div style={{ padding: 40, color: "#fff", textAlign: "center" }}>Loading profile...</div>;
  }

  const handleSave = async (form) => {
    try {
      await updateProfileFull(form);
      setProfile(prev => ({ ...prev, ...form }));
      setEditOpen(false);
    } catch (err) {
      console.error("Save failed", err);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const res = await uploadAvatar(file);

      setProfile(prev => ({
        ...prev,
        avatar: res.data.avatar,
      }));
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  const getAvatarUrl = (avatarPath) => {
    if (!avatarPath) return null;
    if (avatarPath.startsWith('http')) return avatarPath;
    
    // SAFEGUARD: Ensure a leading slash exists
    const path = avatarPath.startsWith('/') ? avatarPath : `/${avatarPath}`;
    return `http://localhost:5000${path}`;
  };

  return (
    <>
      <style>{GOOGLE_FONTS}</style>
      <style>{STYLES}</style>
      <style>{PROFILE_STYLES}</style>

      <div style={{
        position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none",
        background: "radial-gradient(ellipse 70% 40% at 50% -10%, rgba(124,111,255,0.07) 0%, transparent 60%)",
      }} />

      <NavBar />

      <div className="profile-page">
        <div className="profile-cover">
          <div className="profile-cover-inner" />
          <div className="profile-cover-grid" />
        </div>

        <div className="page-wrap">
          <div className="profile-header">
            <div className="profile-avatar-wrap">
              <div
                className="profile-avatar"
                style={{
                  background: profile.avatar
                    ? `url(${getAvatarUrl(profile.avatar)}) center/cover`
                    : profile.avatarColor || 'var(--accent)'
                }}
              >
                {!profile.avatar && profile.name?.charAt(0)}
              </div>
              <div className="profile-avatar-ring" />
            </div>

            <div className="profile-info">
              <div className="profile-name-row">
                <h1 className="profile-name">{profile.name}</h1>
                {Array.isArray(profile?.badges) &&
                  profile.badges.map(b => (
                    <span key={b.label} className="profile-badge"
                      style={{ color: b.color, borderColor: b.color + "40", background: b.color + "12" }}>
                      {b.icon} {b.label}
                    </span>
                  ))}
              </div>

              <div className="profile-handle-row">
                <span className="profile-handle">{profile.handle}</span>
                <span className="profile-sep">·</span>
                <span className="profile-role">{profile.role}</span>
                <span className="profile-sep">·</span>
                <span className="profile-location">{profile.location}</span>
              </div>

              <p className="profile-bio">{profile.bio}</p>

              <div className="profile-links">
                {profile.website && <a className="profile-link" href={`https://${profile.website}`} target="_blank" rel="noreferrer">{profile.website}</a>}
                {profile.twitter && <a className="profile-link" href="#">{profile.twitter}</a>}
                <span className="profile-link">Joined {profile.joined}</span>
              </div>
            </div>

            <div className="profile-actions">
              <button
                className={`btn-follow-profile${following ? " following" : ""}`}
                onClick={() => setFollowing(f => !f)}
              >
                {following ? "✓ Following" : "+ Follow"}
              </button>
              <button className="btn-edit-profile" onClick={() => setEditOpen(true)}>Edit</button>
            </div>
          </div>

          {editOpen && (
            <EditProfileModal
              profile={profile}
              onClose={() => setEditOpen(false)}
              onSave={handleSave}
              onAvatarChange={handleAvatarChange}
            />
          )}

          <div className="profile-stats-strip">
            {[
              { label: "Stories", value: profile.totalPosts || 0 },
              { label: "Followers", value: profile.followers || 0 },
              { label: "Following", value: profile.following || 0 },
              { label: "Total Views", value: profile.totalViews || 0 },
            ].map((s, i) => (
              <div key={i} className="profile-stat-item">
                <div className="profile-stat-val">{s.value}</div>
                <div className="profile-stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="profile-tabs">
            {TABS.map(tab => (
              <button
                key={tab}
                className={`profile-tab${activeTab === tab ? " active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="profile-content">
            {activeTab === "Stories" && (
              <div className="profile-two-col">
                <div className="posts-grid">
                  {myPosts.length > 0 ? (
                    myPosts.map((post, i) => (
                      <ProfilePostCard
                        key={post.id}
                        post={post}
                        index={i}
                        isLiked={likedPosts.has(post.id)}
                        onLike={() => toggleLike(post.id)}
                      />
                    ))
                  ) : (
                    <div className="empty-state">You haven't published any stories yet.</div>
                  )}
                </div>
                <div>
                  <WritingActivity />
                  <TopicDistribution posts={myPosts} />
                </div>
              </div>
            )}
            {activeTab === "Liked" && (
              <div className="posts-grid">
                {posts.filter(p => likedPosts.has(p.id)).map((post, i) => (
                  <ProfilePostCard key={post.id} post={post} index={i} isLiked={true} onLike={() => toggleLike(post.id)} />
                ))}
              </div>
            )}
            {activeTab === "About" && <AboutTab profile={profile} />}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

function EditProfileModal({ profile, onClose, onSave, onAvatarChange }) {
  // We remove the useEffect entirely. The component mounts from scratch 
  // every time the modal is opened, so useState will grab the fresh profile data.
  const [form, setForm] = useState({
    name: profile?.name || "",
    bio: profile?.bio || "",
    website: profile?.website || ""
  });

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2 className="modal-title">Edit Profile</h2>
        <div className="modal-form">
          <input type="file" onChange={onAvatarChange} style={{ color: "white" }} />
          <input
            className="modal-input"
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <textarea
            className="modal-textarea"
            placeholder="Bio"
            value={form.bio}
            onChange={e => setForm({ ...form, bio: e.target.value })}
          />
          <input
            className="modal-input"
            placeholder="Website"
            value={form.website}
            onChange={e => setForm({ ...form, website: e.target.value })}
          />
          <button className="btn-publish" onClick={() => onSave(form)}>Save Changes</button>
        </div>
      </div>
    </>
  );
}


/* ── ProfilePostCard ── */
function ProfilePostCard({ post, index, isLiked, onLike }) {
  return (
    <article className={`post-card fade-up delay-${Math.min(index + 1, 4)}`}>
      <div className="card-image" style={{ background: post.image }}>
        <div className="card-image-gradient" />
        <span className="card-tag" style={{ background: post.tagColor }}>
          {post.tag}
        </span>
        <span className="card-read-time">{post.readTime}</span>
      </div>
      <div className="card-body">
        <h2 className="card-title">{post.title}</h2>
        <p className="card-excerpt">{post.excerpt}</p>
        <div className="card-footer">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{post.date}</span>
            <span style={{ fontSize: 11, color: "var(--text-subtle)" }}>·</span>
            <span style={{ fontSize: 11, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
              </svg>
              {post.views}
            </span>
          </div>
          <div className="card-actions">
            <button className={`action-btn${isLiked ? " liked" : ""}`} onClick={onLike}>
              <svg width="13" height="13" viewBox="0 0 24 24"
                fill={isLiked ? "currentColor" : "none"}
                stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {post.likes + (isLiked ? 1 : 0)}
            </button>
            <button className="btn-read">Read</button>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ── Writing Activity chart ── */
function WritingActivity() {
  const weeks = Array.from({ length: 24 }, (_, i) => ({
    week: i,
    days: Array.from({ length: 7 }, () => Math.floor(Math.random() * 4)),
  }));

  const intensityColor = (v) => {
    if (v === 0) return "rgba(255,255,255,0.05)";
    if (v === 1) return "rgba(232,197,71,0.25)";
    if (v === 2) return "rgba(232,197,71,0.55)";
    return "var(--accent)";
  };

  return (
    <div className="sidebar-card" style={{ marginBottom: 20 }}>
      <div className="sidebar-title">
        Writing Activity
        <span className="sidebar-title-badge">2026</span>
      </div>
      <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
        {weeks.map((w, wi) => (
          <div key={wi} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {w.days.map((d, di) => (
              <div key={di} title={`${d} contribution${d !== 1 ? "s" : ""}`} style={{
                width: 11, height: 11, borderRadius: 2,
                background: intensityColor(d),
                transition: "transform 0.15s",
                cursor: "pointer",
              }}
                onMouseEnter={e => e.target.style.transform = "scale(1.4)"}
                onMouseLeave={e => e.target.style.transform = "scale(1)"}
              />
            ))}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12 }}>
        <span style={{ fontSize: 11, color: "var(--text-subtle)" }}>Less</span>
        {[0, 1, 2, 3].map(v => (
          <div key={v} style={{ width: 11, height: 11, borderRadius: 2, background: intensityColor(v) }} />
        ))}
        <span style={{ fontSize: 11, color: "var(--text-subtle)" }}>More</span>
      </div>
    </div>
  );
}

/* ── Topic Distribution ── */
function TopicDistribution({ posts = [] }) {
  const safePosts = Array.isArray(posts) ? posts : [];

  const counts = safePosts.reduce((acc, p) => {
    // SAFEGUARD: Ensure post has a tag, otherwise categorize as 'Other'
    const tag = p.tag || 'Other';
    acc[tag] = (acc[tag] || 0) + 1;
    return acc;
  }, {});

  const total = safePosts.length;

  const items = Object.entries(counts).map(([tag, count]) => {
    const post = safePosts.find(p => (p.tag || 'Other') === tag);
    return {
      tag,
      count,
      color: post?.tagColor || "var(--accent)",
      pct: total ? Math.round((count / total) * 100) : 0
    };
  });

  return (
    <div className="sidebar-card">
      <div className="sidebar-title">Topics Written</div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map(item => (
          <div key={item.tag}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: item.color }}>
                {item.tag}
              </span>
              <span style={{ fontSize: 11, color: "var(--text-subtle)" }}>
                {item.count} post{item.count !== 1 ? "s" : ""}
              </span>
            </div>

            <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
              <div style={{
                height: "100%",
                width: `${item.pct}%`,
                background: item.color
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── About tab ── */
function AboutTab({ profile }) {
  const infoItems = [
    { icon: "📍", label: "Location", value: profile.location },
    { icon: "🔗", label: "Website", value: profile.website },
    { icon: "𝕏", label: "Twitter", value: profile.twitter },
    { icon: "📅", label: "Joined", value: profile.joined },
    { icon: "✍️", label: "Role", value: profile.role },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, maxWidth: 860 }}>
      <div className="sidebar-card" style={{ gridColumn: "1/-1" }}>
        <div className="sidebar-title">About</div>
        <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.75 }}>{profile.bio}</p>
      </div>

      <div className="sidebar-card">
        <div className="sidebar-title">Info</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {infoItems.map(item => (
            <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 16, width: 22, flexShrink: 0 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 10, color: "var(--text-subtle)", fontFamily: "var(--font-mono)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 1 }}>{item.label}</div>
                <div style={{ fontSize: 13.5, color: "var(--text)" }}>{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-card">
        <div className="sidebar-title">Achievements</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { icon: "✦", title: "Top Writer", desc: "Ranked in top 1% of writers", color: "#e8c547" },
            { icon: "🔥", title: "On a Streak", desc: "30 days of consecutive posts", color: "#e06b50" },
            { icon: "👁", title: "Viral Story", desc: "1 post exceeded 20k views", color: "#7c6fff" },
            { icon: "💬", title: "Conversation Starter", desc: "Avg. 60+ comments per post", color: "#4ecdc4" },
          ].map(a => (
            <div key={a.title} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                background: a.color + "18", border: `1px solid ${a.color}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16,
              }}>{a.icon}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text)", marginBottom: 1 }}>{a.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--text-muted)" }}>{a.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}