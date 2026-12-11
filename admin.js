const loginForm = document.querySelector("#admin-login-form");
const loginEmail = document.querySelector("#admin-email");
const loginSubmit = document.querySelector("#admin-login-submit");
const authStatus = document.querySelector("#admin-auth-status");
const loginPanel = document.querySelector("#admin-login");
const deniedPanel = document.querySelector("#admin-denied");
const dashboard = document.querySelector("#admin-dashboard");
const settingsForm = document.querySelector("#admin-settings-form");
const settingsStatus = document.querySelector("#admin-settings-status");
const guestbookList = document.querySelector("#admin-guestbook-list");
const guestbookStatus = document.querySelector("#admin-guestbook-status");
const notesForm = document.querySelector("#admin-note-form");
const notesStatus = document.querySelector("#admin-notes-status");
const noteList = document.querySelector("#admin-note-list");
const adForm = document.querySelector("#admin-ad-form");
const adStatusMessage = document.querySelector("#admin-ad-status-message");
const communityPostList = document.querySelector("#admin-community-post-list");
const communityCommentList = document.querySelector("#admin-community-comment-list");
const communityPostStatus = document.querySelector("#admin-community-post-status");
const communityCommentStatus = document.querySelector("#admin-community-comment-status");
const supabaseConfig = window.PURINUN_SUPABASE_CONFIG;
const supabaseUrl =
  typeof supabaseConfig?.url === "string" ? supabaseConfig.url.trim() : "";
const supabaseKey =
  typeof supabaseConfig?.publishableKey === "string"
    ? supabaseConfig.publishableKey.trim()
    : "";
const isValidPublicKey = (key) => {
  if (key.startsWith("sb_publishable_")) return true;
  const encodedPayload = key.split(".")[1];
  if (!key.startsWith("eyJ") || !encodedPayload) return false;

  try {
    const base64Payload = encodedPayload.replace(/-/g, "+").replace(/_/g, "/");
    const paddedPayload =
      base64Payload + "=".repeat((4 - (base64Payload.length % 4)) % 4);
    return JSON.parse(window.atob(paddedPayload)).role === "anon";
  } catch {
    return false;
  }
};
let projectUrlIsValid = false;

try {
  const parsedUrl = new URL(supabaseUrl);
  projectUrlIsValid =
    parsedUrl.protocol === "https:" ||
    (parsedUrl.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(parsedUrl.hostname));
} catch {
  projectUrlIsValid = false;
}

const hasSupabaseConfig = projectUrlIsValid && isValidPublicKey(supabaseKey);
const supabaseSdk = window.supabase;
let supabaseClient = null;
let authCheckVersion = 0;
let authorizedUserId = null;

const setStatus = (element, message, isError = false) => {
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("is-error", isError);
};

const describeError = (error) =>
  error instanceof Error ? error.message : String(error);

const setAdminControlsEnabled = (enabled) => {
  for (const control of document.querySelectorAll(
    "#admin-settings-form input, #admin-settings-form textarea, #admin-settings-form select, #admin-settings-form button, #admin-ad-form input, #admin-ad-form textarea, #admin-ad-form button, #admin-note-form input, #admin-note-form textarea, #admin-note-form button, #admin-refresh, #admin-guestbook-refresh, #admin-community-refresh",
  )) {
    control.disabled = !enabled;
  }
};

const clearPrivateData = () => {
  authorizedUserId = null;
  dashboard.hidden = true;
  settingsForm.reset();
  adForm.reset();
  notesForm.reset();
  document.querySelector("#admin-account-email").textContent = "";
  document.querySelector("#admin-account-id").textContent = "";
  document.querySelector("#admin-stat-status").textContent = "—";
  document.querySelector("#admin-stat-messages").textContent = "—";
  document.querySelector("#admin-stat-notes").textContent = "—";
  document.querySelector("#admin-stat-session").textContent = "—";
  document.querySelector("#admin-stat-community").textContent = "—";
  document.querySelector("#admin-stat-ad").textContent = "—";
  guestbookList.replaceChildren();
  communityPostList.replaceChildren();
  communityCommentList.replaceChildren();
  noteList.replaceChildren();
  setAdminControlsEnabled(false);
};

const formatError = (operation, error) =>
  `${operation}に失敗しました: ${describeError(error)}`;

const setLoggedOutView = () => {
  clearPrivateData();
  loginPanel.hidden = false;
};

const renderGuestbook = (entries) => {
  guestbookList.replaceChildren();
  if (entries.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "投稿はありません。";
    guestbookList.appendChild(empty);
    return;
  }

  const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  for (const entry of entries) {
    const item = document.createElement("li");
    const heading = document.createElement("div");
    const name = document.createElement("strong");
    const date = document.createElement("time");
    const message = document.createElement("p");
    const removeButton = document.createElement("button");
    const createdAt = new Date(entry.created_at);

    item.className = "admin-entry";
    heading.className = "admin-entry-heading";
    name.textContent = String(entry.name ?? "");
    if (Number.isFinite(createdAt.getTime())) {
      date.dateTime = createdAt.toISOString();
      date.textContent = dateFormatter.format(createdAt);
    } else {
      date.textContent = "日時不明";
    }
    message.textContent = String(entry.message ?? "");
    removeButton.type = "button";
    removeButton.className = "admin-entry-delete";
    removeButton.textContent = "削除";
    removeButton.dataset.entryId = String(entry.id);
    removeButton.addEventListener("click", async () => {
      if (!authorizedUserId || !window.confirm("この投稿を削除しますか？")) return;
      removeButton.disabled = true;
      setStatus(guestbookStatus, "投稿を削除中…");
      try {
        const { error } = await supabaseClient
          .from("guestbook_messages")
          .delete()
          .eq("id", entry.id);
        if (error) throw error;
        await loadGuestbook();
      } catch (error) {
        console.error("Guestbook message could not be deleted.", error);
        setStatus(guestbookStatus, formatError("投稿の削除", error), true);
        removeButton.disabled = false;
      }
    });

    heading.append(name, date);
    item.append(heading, message, removeButton);
    guestbookList.appendChild(item);
  }
};

const loadGuestbook = async () => {
  if (!authorizedUserId) return;
  const requestingUserId = authorizedUserId;
  setStatus(guestbookStatus, "投稿を読み込み中…");

  const { data, error } = await supabaseClient
    .from("guestbook_messages")
    .select("id, name, message, created_at")
    .order("created_at", { ascending: false })
    .limit(100);
  if (authorizedUserId !== requestingUserId) return;
  if (error) {
    console.error("Guestbook messages could not be loaded.", error);
    setStatus(guestbookStatus, formatError("投稿の読み込み", error), true);
    return;
  }

  renderGuestbook(data ?? []);
  document.querySelector("#admin-stat-messages").textContent = String(
    (data ?? []).length,
  );
  setStatus(
    guestbookStatus,
    `${(data ?? []).length}件を表示中（最大100件）。`,
  );
};

const renderNotes = (notes) => {
  noteList.replaceChildren();
  if (notes.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "メモはまだありません。";
    noteList.appendChild(empty);
    return;
  }

  const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  for (const note of notes) {
    const item = document.createElement("li");
    const checkbox = document.createElement("input");
    const copy = document.createElement("div");
    const heading = document.createElement("div");
    const title = document.createElement("strong");
    const date = document.createElement("time");
    const body = document.createElement("p");
    const removeButton = document.createElement("button");
    const createdAt = new Date(note.created_at);

    item.className = `admin-note${note.is_done ? " is-done" : ""}`;
    checkbox.type = "checkbox";
    checkbox.className = "admin-note-checkbox";
    checkbox.checked = Boolean(note.is_done);
    checkbox.disabled = !authorizedUserId;
    checkbox.setAttribute("aria-label", `${note.title}を完了にする`);
    checkbox.addEventListener("change", async () => {
      if (!authorizedUserId) return;
      checkbox.disabled = true;
      setStatus(notesStatus, "メモを更新中…");
      try {
        const { error } = await supabaseClient
          .from("developer_notes")
          .update({ is_done: checkbox.checked, updated_at: new Date().toISOString() })
          .eq("id", note.id);
        if (error) throw error;
        await loadNotes();
      } catch (error) {
        console.error("Developer note could not be updated.", error);
        setStatus(notesStatus, formatError("メモの更新", error), true);
        checkbox.checked = Boolean(note.is_done);
        checkbox.disabled = false;
      }
    });

    copy.className = "admin-note-copy";
    heading.className = "admin-note-heading";
    title.textContent = String(note.title ?? "");
    if (Number.isFinite(createdAt.getTime())) {
      date.dateTime = createdAt.toISOString();
      date.textContent = dateFormatter.format(createdAt);
    } else {
      date.textContent = "日時不明";
    }
    body.textContent = String(note.body ?? "");
    removeButton.type = "button";
    removeButton.className = "admin-note-delete";
    removeButton.textContent = "削除";
    removeButton.disabled = !authorizedUserId;
    removeButton.addEventListener("click", async () => {
      if (!authorizedUserId || !window.confirm("この非公開メモを削除しますか？")) return;
      removeButton.disabled = true;
      setStatus(notesStatus, "メモを削除中…");
      try {
        const { error } = await supabaseClient
          .from("developer_notes")
          .delete()
          .eq("id", note.id);
        if (error) throw error;
        await loadNotes();
      } catch (error) {
        console.error("Developer note could not be deleted.", error);
        setStatus(notesStatus, formatError("メモの削除", error), true);
        removeButton.disabled = false;
      }
    });

    heading.append(title, date);
    copy.append(heading, body);
    item.append(checkbox, copy, removeButton);
    noteList.appendChild(item);
  }
};

const loadNotes = async () => {
  if (!authorizedUserId) return false;
  const requestingUserId = authorizedUserId;
  setStatus(notesStatus, "メモを読み込み中…");

  const { data, error } = await supabaseClient
    .from("developer_notes")
    .select("id, title, body, is_done, created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (authorizedUserId !== requestingUserId) return false;
  if (error) {
    console.error("Developer notes could not be loaded.", error);
    setStatus(notesStatus, formatError("メモの読み込み", error), true);
    return false;
  }

  renderNotes(data ?? []);
  document.querySelector("#admin-stat-notes").textContent = String(
    (data ?? []).length,
  );
  setStatus(notesStatus, `${(data ?? []).length}件の非公開メモ。`);
  return true;
};

const loadSettings = async () => {
  if (!authorizedUserId) return false;
  const requestingUserId = authorizedUserId;
  setStatus(settingsStatus, "公開設定を読み込み中…");

  const { data, error } = await supabaseClient
    .from("profile_public_settings")
    .select("status, daily_message, party_headline, party_message, party_games")
    .eq("id", 1)
    .single();
  if (authorizedUserId !== requestingUserId) return false;
  if (error) {
    console.error("Public profile settings could not be loaded.", error);
    setStatus(settingsStatus, formatError("公開設定の読み込み", error), true);
    return false;
  }

  settingsForm.elements.status.value = data.status;
  settingsForm.elements.dailyMessage.value = data.daily_message;
  settingsForm.elements.partyHeadline.value = data.party_headline;
  settingsForm.elements.partyMessage.value = data.party_message;
  settingsForm.elements.partyGames.value = data.party_games;
  const labels = {
    online: "オンライン / 仲間募集中",
    gaming: "プレイ中 / いっしょに遊ぼう",
    away: "離席中 / またあとで",
  };
  document.querySelector("#admin-stat-status").textContent =
    labels[data.status] ?? data.status;
  setStatus(settingsStatus, "公開設定を読み込みました。");
  return true;
};

const adFields = [
  ["label", "ad_label"],
  ["status", "ad_status"],
  ["kicker", "ad_kicker"],
  ["title", "ad_title"],
  ["emphasis", "ad_emphasis"],
  ["description", "ad_description"],
  ["buttonText", "ad_button_text"],
  ["linkUrl", "ad_link_url"],
  ["imageUrl", "ad_image_url"],
  ["footerLeft", "ad_footer_left"],
  ["footerRight", "ad_footer_right"],
];

const updateAdPreview = () => {
  const formData = new FormData(adForm);
  const heading = [
    String(formData.get("title") ?? ""),
    String(formData.get("emphasis") ?? ""),
  ]
    .filter(Boolean)
    .join(" ");
  document.querySelector("#admin-ad-preview-heading").textContent =
    heading || "広告プレビュー";
  document.querySelector("#admin-ad-preview-description").textContent =
    String(formData.get("description") ?? "");
  document.querySelector("#admin-ad-preview-link").textContent =
    String(formData.get("linkUrl") ?? "");

  const image = document.querySelector("#admin-ad-preview-image");
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  if (!imageUrl) {
    image.removeAttribute("src");
    image.hidden = true;
    return;
  }
  try {
    const parsedUrl = new URL(imageUrl, window.location.href);
    if (["http:", "https:"].includes(parsedUrl.protocol)) {
      image.src = parsedUrl.href;
      image.hidden = false;
    } else {
      image.removeAttribute("src");
      image.hidden = true;
    }
  } catch {
    image.removeAttribute("src");
    image.hidden = true;
  }
};

const loadAdvertisement = async () => {
  if (!authorizedUserId) return false;
  const requestingUserId = authorizedUserId;
  setStatus(adStatusMessage, "広告設定を読み込み中…");
  const { data, error } = await supabaseClient
    .from("profile_public_settings")
    .select(
      `ad_enabled, ${adFields.map(([, column]) => column).join(", ")}`,
    )
    .eq("id", 1)
    .single();
  if (authorizedUserId !== requestingUserId) return false;
  if (error) {
    console.error("Advertisement settings could not be loaded.", error);
    setStatus(
      adStatusMessage,
      `広告設定を読み込めません。supabase-admin.sql の広告設定SQLを実行してください。${describeError(error)}`,
      true,
    );
    return false;
  }

  adForm.elements.enabled.checked = Boolean(data.ad_enabled);
  for (const [field, column] of adFields) {
    adForm.elements[field].value = String(data[column] ?? "");
  }
  document.querySelector("#admin-stat-ad").textContent =
    data.ad_enabled ? "公開中" : "非公開";
  updateAdPreview();
  setStatus(adStatusMessage, "広告設定を読み込みました。");
  return true;
};

const renderCommunityEntries = (list, entries, profiles, kind) => {
  list.replaceChildren();
  if (entries.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = kind === "post" ? "投稿はありません。" : "コメントはありません。";
    list.appendChild(empty);
    return;
  }

  const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  for (const entry of entries) {
    const item = document.createElement("li");
    const heading = document.createElement("div");
    const author = document.createElement("strong");
    const date = document.createElement("time");
    const body = document.createElement("p");
    const removeButton = document.createElement("button");
    const createdAt = new Date(entry.created_at);

    item.className = "admin-entry";
    heading.className = "admin-entry-heading";
    author.textContent = profiles.get(entry.author_id) ?? "メンバー";
    if (Number.isFinite(createdAt.getTime())) {
      date.dateTime = createdAt.toISOString();
      date.textContent = dateFormatter.format(createdAt);
    } else {
      date.textContent = "日時不明";
    }
    body.textContent =
      typeof entry.body === "string" && entry.body.trim()
        ? entry.body
        : "画像付き投稿";
    removeButton.type = "button";
    removeButton.className = "admin-entry-delete";
    removeButton.textContent = kind === "post" ? "投稿を削除" : "コメントを削除";
    removeButton.disabled = !authorizedUserId;
    removeButton.addEventListener("click", async () => {
      const label = kind === "post" ? "投稿" : "コメント";
      if (!authorizedUserId || !window.confirm(`この${label}を削除しますか？`)) return;
      removeButton.disabled = true;
      setStatus(
        kind === "post" ? communityPostStatus : communityCommentStatus,
        `${label}を削除中…`,
      );
      try {
        const table = kind === "post" ? "community_posts" : "community_comments";
        const { error } = await supabaseClient
          .from(table)
          .delete()
          .eq("id", entry.id);
        if (error) throw error;
        if (kind === "post" && entry.image_paths?.length) {
          const { error: imageError } = await supabaseClient.storage
            .from("community-post-images")
            .remove(entry.image_paths);
          if (imageError) {
            console.error("Deleted community post images could not be removed.", imageError);
            await loadCommunityModeration();
            setStatus(
              communityPostStatus,
              `投稿は削除されましたが、画像の削除に失敗しました。${describeError(imageError)}`,
              true,
            );
            return;
          }
        }
        await loadCommunityModeration();
      } catch (error) {
        console.error(`Community ${kind} could not be deleted.`, error);
        setStatus(
          kind === "post" ? communityPostStatus : communityCommentStatus,
          formatError(`${label}の削除`, error),
          true,
        );
        removeButton.disabled = false;
      }
    });

    heading.append(author, date);
    item.append(heading, body, removeButton);
    list.appendChild(item);
  }
};

const loadCommunityModeration = async () => {
  if (!authorizedUserId) return false;
  const requestingUserId = authorizedUserId;
  setStatus(communityPostStatus, "投稿を読み込み中…");
  setStatus(communityCommentStatus, "コメントを読み込み中…");

  try {
    const [postResult, commentResult] = await Promise.all([
      supabaseClient
        .from("community_posts")
        .select("id, author_id, body, image_paths, created_at")
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(50),
      supabaseClient
        .from("community_comments")
        .select("id, author_id, body, created_at")
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(50),
    ]);
    if (authorizedUserId !== requestingUserId) return false;
    if (postResult.error) throw postResult.error;
    if (commentResult.error) throw commentResult.error;

    const posts = postResult.data ?? [];
    const comments = commentResult.data ?? [];
    const userIds = [
      ...new Set([...posts, ...comments].map((entry) => entry.author_id)),
    ];
    let profiles = new Map();
    if (userIds.length > 0) {
      const { data, error } = await supabaseClient
        .from("community_profiles")
        .select("user_id, display_name")
        .in("user_id", userIds);
      if (error) throw error;
      profiles = new Map(
        (data ?? []).map((profile) => [profile.user_id, profile.display_name]),
      );
    }
    if (authorizedUserId !== requestingUserId) return false;

    renderCommunityEntries(communityPostList, posts, profiles, "post");
    renderCommunityEntries(communityCommentList, comments, profiles, "comment");
    document.querySelector("#admin-stat-community").textContent =
      `${posts.length}${posts.length === 50 ? "+" : ""}`;
    setStatus(communityPostStatus, `${posts.length}件を表示中（最大50件）。`);
    setStatus(communityCommentStatus, `${comments.length}件を表示中（最大50件）。`);
    return true;
  } catch (error) {
    console.error("Community content could not be loaded.", error);
    setStatus(communityPostStatus, formatError("投稿の読み込み", error), true);
    setStatus(
      communityCommentStatus,
      "コミュニティテーブルの権限とSupabase設定を確認してください。",
      true,
    );
    return false;
  }
};

const refreshDashboard = async () => {
  if (!authorizedUserId) return;
  await Promise.all([
    loadSettings(),
    loadAdvertisement(),
    loadCommunityModeration(),
    loadGuestbook(),
    loadNotes(),
  ]);
};

const handleAuthSession = async (session) => {
  const version = ++authCheckVersion;
  if (!session?.user) {
    setLoggedOutView();
    return;
  }

  clearPrivateData();
  loginPanel.hidden = true;
  setStatus(authStatus, "開発者権限を確認中…");
  const { data, error } = await supabaseClient.rpc("is_profile_developer");
  if (version !== authCheckVersion) return;

  if (error) {
    console.error("Developer access could not be verified.", error);
    await supabaseClient.auth.signOut({ scope: "local" });
    setLoggedOutView();
    setStatus(
      authStatus,
      `権限を確認できませんでした。SQL設定と通信状態を確認してください。${describeError(error)}`,
      true,
    );
    return;
  }

  if (data !== true) {
    setLoggedOutView();
    deniedPanel.hidden = false;
    setStatus(authStatus, "このアカウントには開発者権限がありません。", true);
    await supabaseClient.auth.signOut({ scope: "local" });
    return;
  }

  authorizedUserId = session.user.id;
  loginPanel.hidden = true;
  deniedPanel.hidden = true;
  dashboard.hidden = false;
  document.querySelector("#admin-account-email").textContent =
    session.user.email ?? "メールアドレス未設定";
  document.querySelector("#admin-account-id").textContent =
    `User ID: ${session.user.id}`;
  const expiresAt = Number(session.expires_at);
  document.querySelector("#admin-stat-session").textContent =
    Number.isFinite(expiresAt) && expiresAt > 0
      ? new Intl.DateTimeFormat("ja-JP", {
          dateStyle: "short",
          timeStyle: "short",
        }).format(new Date(expiresAt * 1000))
      : "有効期限を確認できません";
  setAdminControlsEnabled(true);
  setStatus(authStatus, "開発者として認証されました。");
  await refreshDashboard();
};

if (!hasSupabaseConfig) {
  setStatus(
    authStatus,
    "supabase-config.js に Project URL と Publishable Keyを設定してください。",
    true,
  );
} else if (typeof supabaseSdk?.createClient !== "function") {
  setStatus(
    authStatus,
    "Supabase SDKを読み込めません。インターネット接続を確認してください。",
    true,
  );
  console.error("The Supabase JavaScript SDK was not loaded for the admin page.");
} else {
  try {
    supabaseClient = supabaseSdk.createClient(supabaseUrl, supabaseKey);
    loginEmail.disabled = false;
    loginSubmit.disabled = false;
    setStatus(
      authStatus,
      "招待されたメールアドレスを入力して、ログインリンクを送信してください。",
    );

    supabaseClient.auth.onAuthStateChange((_event, session) => {
      window.setTimeout(() => {
        void handleAuthSession(session).catch((error) => {
          console.error("Developer session could not be processed.", error);
          setLoggedOutView();
          setStatus(authStatus, formatError("ログイン状態の確認", error), true);
        });
      }, 0);
    });

    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      deniedPanel.hidden = true;
      const email = loginEmail.value.trim();
      if (!email) return;

      loginSubmit.disabled = true;
      setStatus(authStatus, "ログインリンクを送信中…");
      try {
        const redirectUrl = new URL("admin.html", window.location.href).href;
        const { error } = await supabaseClient.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: redirectUrl,
            shouldCreateUser: false,
          },
        });
        if (error) throw error;
        setStatus(
          authStatus,
          "招待済みアドレスへログインリンクを送信しました。メールをご確認ください。",
        );
      } catch (error) {
        console.error("Developer login link could not be sent.", error);
        setStatus(authStatus, formatError("ログインリンクの送信", error), true);
      } finally {
        loginSubmit.disabled = false;
      }
    });

    settingsForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!authorizedUserId) return;

      const formData = new FormData(settingsForm);
      const partyGames = String(formData.get("partyGames") ?? "")
        .split(/\r?\n/)
        .map((game) => game.trim())
        .filter(Boolean);
      if (partyGames.length < 1 || partyGames.length > 20) {
        setStatus(settingsStatus, "ゲーム一覧は1〜20件にしてください。", true);
        return;
      }

      const submit = document.querySelector("#admin-settings-submit");
      const requestUserId = authorizedUserId;
      submit.disabled = true;
      setStatus(settingsStatus, "公開プロフィールを保存中…");
      try {
        const { error } = await supabaseClient
          .from("profile_public_settings")
          .update({
            status: String(formData.get("status")),
            daily_message: String(formData.get("dailyMessage") ?? "").trim(),
            party_headline: String(formData.get("partyHeadline") ?? "").trim(),
            party_message: String(formData.get("partyMessage") ?? "").trim(),
            party_games: partyGames.join("\n"),
            updated_at: new Date().toISOString(),
          })
          .eq("id", 1)
          .select("id")
          .single();
        if (error) throw error;
        const reloaded = await loadSettings();
        if (authorizedUserId !== requestUserId) return;
        if (reloaded) {
          setStatus(settingsStatus, "公開プロフィールを保存しました。");
        } else {
          setStatus(
            settingsStatus,
            `公開設定は保存されましたが、再読み込みできませんでした。${settingsStatus.textContent}`,
            true,
          );
        }
      } catch (error) {
        console.error("Public profile settings could not be saved.", error);
        if (authorizedUserId === requestUserId) {
          setStatus(settingsStatus, formatError("公開設定の保存", error), true);
        }
      } finally {
        if (authorizedUserId === requestUserId) submit.disabled = false;
      }
    });

    adForm.addEventListener("input", updateAdPreview);
    adForm.addEventListener("change", updateAdPreview);
    adForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!authorizedUserId) return;

      const formData = new FormData(adForm);
      const linkUrl = String(formData.get("linkUrl") ?? "").trim();
      const imageUrl = String(formData.get("imageUrl") ?? "").trim();
      let parsedLink;
      try {
        parsedLink = new URL(linkUrl);
      } catch {
        setStatus(adStatusMessage, "リンク先に有効なURLを入力してください。", true);
        return;
      }
      if (parsedLink.protocol !== "https:") {
        setStatus(adStatusMessage, "リンク先は https:// から始まるURLにしてください。", true);
        return;
      }
      if (imageUrl) {
        try {
          const parsedImage = new URL(imageUrl, window.location.href);
          if (!["http:", "https:"].includes(parsedImage.protocol)) {
            throw new Error("Unsupported image URL protocol");
          }
        } catch {
          setStatus(
            adStatusMessage,
            "画像には https:// のURL、またはサイト内の相対パスを指定してください。",
            true,
          );
          return;
        }
      }

      const values = Object.fromEntries(
        adFields.map(([field, column]) => [
          column,
          String(formData.get(field) ?? "").trim(),
        ]),
      );
      const requestUserId = authorizedUserId;
      const submit = document.querySelector("#admin-ad-submit");
      submit.disabled = true;
      setStatus(adStatusMessage, "広告を保存中…");
      try {
        const { error } = await supabaseClient
          .from("profile_public_settings")
          .update({
            ad_enabled: Boolean(formData.get("enabled")),
            ...values,
            updated_at: new Date().toISOString(),
          })
          .eq("id", 1)
          .select("id")
          .single();
        if (error) throw error;
        if (authorizedUserId !== requestUserId) return;
        const reloaded = await loadAdvertisement();
        if (authorizedUserId !== requestUserId) return;
        if (reloaded) {
          setStatus(adStatusMessage, "広告を保存しました。公開ページを再読み込みすると反映されます。");
        } else {
          setStatus(
            adStatusMessage,
            `広告は保存されましたが、再読み込みできませんでした。${adStatusMessage.textContent}`,
            true,
          );
        }
      } catch (error) {
        console.error("Advertisement settings could not be saved.", error);
        if (authorizedUserId === requestUserId) {
          setStatus(adStatusMessage, formatError("広告の保存", error), true);
        }
      } finally {
        if (authorizedUserId === requestUserId) submit.disabled = false;
      }
    });

    notesForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!authorizedUserId) return;
      const formData = new FormData(notesForm);
      const title = String(formData.get("title") ?? "").trim();
      const body = String(formData.get("body") ?? "").trim();
      if (!title) {
        setStatus(notesStatus, "タイトルを入力してください。", true);
        return;
      }

      const submit = document.querySelector("#admin-note-submit");
      const requestUserId = authorizedUserId;
      submit.disabled = true;
      setStatus(notesStatus, "非公開メモを保存中…");
      try {
        const { error } = await supabaseClient
          .from("developer_notes")
          .insert({ title, body });
        if (error) throw error;
        notesForm.reset();
        const reloaded = await loadNotes();
        if (authorizedUserId !== requestUserId) return;
        if (reloaded) {
          setStatus(notesStatus, "非公開メモを追加しました。");
        } else {
          setStatus(
            notesStatus,
            `メモは追加されましたが、一覧を再読み込みできませんでした。${notesStatus.textContent}`,
            true,
          );
        }
      } catch (error) {
        console.error("Developer note could not be added.", error);
        if (authorizedUserId === requestUserId) {
          setStatus(notesStatus, formatError("メモの追加", error), true);
        }
      } finally {
        if (authorizedUserId === requestUserId) submit.disabled = false;
      }
    });

    document.querySelector("#admin-refresh").addEventListener("click", () => {
      void refreshDashboard();
    });
    document
      .querySelector("#admin-guestbook-refresh")
      .addEventListener("click", () => {
        void loadGuestbook();
      });
    document
      .querySelector("#admin-community-refresh")
      .addEventListener("click", () => {
        void loadCommunityModeration();
      });
    document.querySelector("#admin-signout").addEventListener("click", async () => {
      const button = document.querySelector("#admin-signout");
      button.disabled = true;
      try {
        const { error } = await supabaseClient.auth.signOut({ scope: "local" });
        if (error) throw error;
        deniedPanel.hidden = true;
        setStatus(authStatus, "ログアウトしました。");
      } catch (error) {
        console.error("Developer could not be signed out.", error);
        setStatus(authStatus, formatError("ログアウト", error), true);
      } finally {
        button.disabled = false;
      }
    });
  } catch (error) {
    console.error("Supabase admin client could not be initialized.", error);
    setStatus(authStatus, formatError("Supabaseの初期化", error), true);
  }
}
