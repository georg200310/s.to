// ==UserScript==
// @name         SerienStream AutoSkip – IntroDB + TheIntroDB + AniSkip
// @namespace    local.serienstream.autoskip
// @version      3.9.7
// @description  Aktiv auf s.to / serienstream.*, bekannten Hostern & Embed-Player-Mirrors: 4 Datenbanken, 6 Kategorien, Verlauf & Gesehen-Status.
// @match        *://s.to/*
// @match        *://*.s.to/*
// @match        *://serienstream.to/*
// @match        *://*.serienstream.to/*
// @match        *://serienstream.cx/*
// @match        *://*.serienstream.cx/*
// @match        *://serienstream.sx/*
// @match        *://*.serienstream.sx/*
// @match        *://voe.sx/*
// @match        *://*.voe.sx/*
// @match        *://voe-unblock.com/*
// @match        *://*.voe-unblock.com/*
// @match        *://voeunblock.com/*
// @match        *://*.voeunblock.com/*
// @match        *://voeunblk.com/*
// @match        *://*.voeunblk.com/*
// @match        *://voe.bar/*
// @match        *://*.voe.bar/*
// @match        *://voe.vin/*
// @match        *://*.voe.vin/*
// @match        *://vidoza.net/*
// @match        *://*.vidoza.net/*
// @match        *://vidoza.org/*
// @match        *://*.vidoza.org/*
// @match        *://vidoza.co/*
// @match        *://*.vidoza.co/*
// @match        *://videzz.net/*
// @match        *://*.videzz.net/*
// @match        *://vidmoly.net/*
// @match        *://*.vidmoly.net/*
// @match        *://vidmoly.me/*
// @match        *://*.vidmoly.me/*
// @match        *://vidmoly.to/*
// @match        *://*.vidmoly.to/*
// @match        *://vidmoly.biz/*
// @match        *://*.vidmoly.biz/*
// @match        *://filemoon.sx/*
// @match        *://*.filemoon.sx/*
// @match        *://filemoon.to/*
// @match        *://*.filemoon.to/*
// @match        *://filemoon.in/*
// @match        *://*.filemoon.in/*
// @match        *://filemoon.wf/*
// @match        *://*.filemoon.wf/*
// @match        *://filemoon.nl/*
// @match        *://*.filemoon.nl/*
// @match        *://moonmov.pro/*
// @match        *://*.moonmov.pro/*
// @match        *://bysezejataos.com/*
// @match        *://*.bysezejataos.com/*
// @match        *://doodstream.com/*
// @match        *://*.doodstream.com/*
// @match        *://dood.watch/*
// @match        *://*.dood.watch/*
// @match        *://dood.to/*
// @match        *://*.dood.to/*
// @match        *://dood.li/*
// @match        *://*.dood.li/*
// @match        *://dood.wf/*
// @match        *://*.dood.wf/*
// @match        *://dood.yt/*
// @match        *://*.dood.yt/*
// @match        *://dood.so/*
// @match        *://*.dood.so/*
// @match        *://dood.pm/*
// @match        *://*.dood.pm/*
// @match        *://dood.la/*
// @match        *://*.dood.la/*
// @match        *://dood.ws/*
// @match        *://*.dood.ws/*
// @match        *://dood.sh/*
// @match        *://*.dood.sh/*
// @match        *://d0000d.com/*
// @match        *://*.d0000d.com/*
// @match        *://d000d.com/*
// @match        *://*.d000d.com/*
// @match        *://ds2play.com/*
// @match        *://*.ds2play.com/*
// @match        *://doods.pro/*
// @match        *://*.doods.pro/*
// @match        *://luluvdo.com/*
// @match        *://*.luluvdo.com/*
// @match        *://lulustream.com/*
// @match        *://*.lulustream.com/*
// @match        *://luluvid.com/*
// @match        *://*.luluvid.com/*
// @match        *://streamtape.com/*
// @match        *://*.streamtape.com/*
// @match        *://streamtape.to/*
// @match        *://*.streamtape.to/*
// @match        *://streamtape.net/*
// @match        *://*.streamtape.net/*
// @match        *://streamtape.xyz/*
// @match        *://*.streamtape.xyz/*
// @match        *://stape.fun/*
// @match        *://*.stape.fun/*
// @match        *://strtape.cloud/*
// @match        *://*.strtape.cloud/*
// @match        *://streamta.pe/*
// @match        *://*.streamta.pe/*
// @match        *://mixdrop.co/*
// @match        *://*.mixdrop.co/*
// @match        *://mixdrop.to/*
// @match        *://*.mixdrop.to/*
// @match        *://mixdrop.sx/*
// @match        *://*.mixdrop.sx/*
// @match        *://mixdrop.bz/*
// @match        *://*.mixdrop.bz/*
// @match        *://mixdrop.ag/*
// @match        *://*.mixdrop.ag/*
// @match        *://mixdrop.ch/*
// @match        *://*.mixdrop.ch/*
// @match        *://upstream.to/*
// @match        *://*.upstream.to/*
// @match        *://speedfiles.net/*
// @match        *://*.speedfiles.net/*
// @match        *://bigwarp.io/*
// @match        *://*.bigwarp.io/*
// @match        *://bigwarp.pro/*
// @match        *://*.bigwarp.pro/*
// @match        *://gxplayer.xyz/*
// @match        *://*.gxplayer.xyz/*
// @match        *://goodstream.one/*
// @match        *://*.goodstream.one/*
// @match        *://netu.tv/*
// @match        *://*.netu.tv/*
// @match        *://hqq.tv/*
// @match        *://*.hqq.tv/*
// @match        *://waaw.to/*
// @match        *://*.waaw.to/*
// @match        *://mp4upload.com/*
// @match        *://*.mp4upload.com/*
// @match        *://supervideo.tv/*
// @match        *://*.supervideo.tv/*
// @match        *://supervideo.cc/*
// @match        *://*.supervideo.cc/*
// @match        *://sendvid.com/*
// @match        *://*.sendvid.com/*
// @match        *://vudeo.io/*
// @match        *://*.vudeo.io/*
// @match        *://vudeo.net/*
// @match        *://*.vudeo.net/*
// @match        *://vudeo.co/*
// @match        *://*.vudeo.co/*
// @match        *://dropload.io/*
// @match        *://*.dropload.io/*
// @match        *://vidhide.com/*
// @match        *://*.vidhide.com/*
// @match        *://vidhide.pro/*
// @match        *://*.vidhide.pro/*
// @match        *://vidhide.vip/*
// @match        *://*.vidhide.vip/*
// @match        *://vidhide.pre/*
// @match        *://*.vidhide.pre/*
// @match        *://myvidplay.com/*
// @match        *://*.myvidplay.com/*
// @match        *://do7go.com/*
// @match        *://*.do7go.com/*
// @match        *://d0o0d.com/*
// @match        *://*.d0o0d.com/*
// @match        *://doodster.com/*
// @match        *://*.doodster.com/*
// @match        *://d-s.io/*
// @match        *://*.d-s.io/*
// @match        *://kerapoxy.cc/*
// @match        *://*.kerapoxy.cc/*
// @match        *://bysebuho.com/*
// @match        *://*.bysebuho.com/*
// @match        *://f16px.com/*
// @match        *://*.f16px.com/*
// @match        *://voe-network.net/*
// @match        *://*.voe-network.net/*
// @match        *://*/e/*
// @match        *://*/embed/*
// @match        *://*/embed-*
// @match        *://*/v/*
// @match        *://*/player/*
// @exclude      *://google.com/*
// @exclude      *://*.google.com/*
// @exclude      *://google.de/*
// @exclude      *://*.google.de/*
// @exclude      *://google.at/*
// @exclude      *://*.google.at/*
// @exclude      *://google.ch/*
// @exclude      *://*.google.ch/*
// @exclude      *://*.google.co.uk/*
// @exclude      *://*.gstatic.com/*
// @exclude      *://*.googleapis.com/*
// @exclude      *://*.youtube.com/*
// @exclude      *://*.youtube-nocookie.com/*
// @exclude      *://youtu.be/*
// @exclude      *://*.bing.com/*
// @exclude      *://*.duckduckgo.com/*
// @exclude      *://*.wikipedia.org/*
// @exclude      *://*.reddit.com/*
// @exclude      *://*.instagram.com/*
// @exclude      *://*.facebook.com/*
// @exclude      *://*.twitter.com/*
// @exclude      *://*.x.com/*
// @exclude      *://*.tiktok.com/*
// @exclude      *://*.twitch.tv/*
// @exclude      *://*.github.com/*
// @exclude      *://*.amazon.*/*
// @exclude      *://*.ebay.*/*
// @exclude      *://*.netflix.com/*
// @exclude      *://*.primevideo.com/*
// @exclude      *://*.disneyplus.com/*
// @exclude      *://*.crunchyroll.com/*
// @exclude      *://challenges.cloudflare.com/*
// @exclude      *://*.challenges.cloudflare.com/*
// @exclude      *://*.hcaptcha.com/*
// @exclude      *://hcaptcha.com/*
// @exclude      *://*.recaptcha.net/*
// @exclude      *://recaptcha.net/*
// @exclude      *://www.google.com/recaptcha/*
// @exclude      *://*.google.com/recaptcha/*
// @exclude      *://*.gstatic.com/recaptcha/*
// @exclude      *://*.arkoselabs.com/*
// @exclude      *://*.funcaptcha.com/*
// @exclude      *://*.geetest.com/*
// @exclude      *://*.ddos-guard.net/*
// @exclude      *://*.captcha.com/*
// @exclude      *://*.friendlycaptcha.com/*
// @exclude      *://*.turnstile.*/*
// @exclude      *://*/cdn-cgi/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.xmlHttpRequest
// @connect      api.introdb.app
// @connect      api.theintrodb.org
// @connect      api.skipdb.tv
// @connect      api.aniskip.com
// @connect      api.tvmaze.com
// @connect      api.jikan.moe
// ==/UserScript==

(() => {
    'use strict';

    const INSTANCE_KEY = '__ssAutoSkipInstance';
    const VERSION_LABEL = 'AutoSkip 3.9';
    if (window[INSTANCE_KEY]) return;
    window[INSTANCE_KEY] = VERSION_LABEL;

    const DB_KEY = 'ss_autoskip_database_v4';
    const BRIDGE_KEY = 'ss_autoskip_portal_context_v4';
    const HISTORY_KEY = 'ss_autoskip_watch_history_v1';
    const WATCHED_KEY = 'ss_autoskip_watched_episodes_v1';
    const SEG_CACHE_KEY = 'ss_autoskip_seg_cache_v2';
    const ID_CACHE_KEY = 'ss_autoskip_id_cache_v1';
    const AUTO_LOOKUP_KEY = 'ss_autoskip_auto_lookup_v3';
    const AUTO_SKIP_KEY = 'ss_autoskip_auto_skip_v3';
    const AUTO_RECAP_KEY = 'ss_autoskip_auto_recap_v1';
    const AUTO_PREVIEW_KEY = 'ss_autoskip_auto_preview_v1';
    const AUTO_OUTRO_KEY = 'ss_autoskip_auto_outro_v3';
    const AUTO_POST_CREDITS_KEY = 'ss_autoskip_auto_post_credits_v1';
    const AUTO_RESUME_KEY = 'ss_autoskip_auto_resume_v1';
    const SNAP_ZERO_KEY = 'ss_autoskip_snap_zero_v1';
    const BTN_POS_KEY = 'ss_autoskip_btn_pos_v1';
    const HISTORY_MAX_ENTRIES = 200;
    const HISTORY_SAVE_INTERVAL_MS = 4000;
    const BRIDGE_TTL_MS = 30 * 60 * 1000;
    const SEG_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
    const ID_CACHE_TTL_MS = 14 * 24 * 60 * 60 * 1000;
    const REQUEST_TIMEOUT_MS = 5500;
    const CHILD_ACTIVE_TTL_MS = 5000;
    const FRAME_MSG_TYPE = 'ss-autoskip-player-active';

    const PORTAL_HOSTS = /(^|\.)s\.to$|(^|\.)serienstream\.(to|cx|sx)$/i;
    const KNOWN_HOSTER_HOSTS = /(^|\.)(voe\.sx|voe-unblock\.com|voeunblock\d*\.com|voeunblk\.com|voe\.(bar|vin)|voe-network\.net|vidoza\.(net|org|co)|videzz\.net|vidmoly\.(net|me|to|biz)|filemoon\.(sx|to|in|wf|nl)|moonmov\.pro|bysezejataos\.com|bysebuho\.com|kerapoxy\.cc|f16px\.com|doodstream\.com|dood\.(watch|to|li|wf|yt|so|pm|la|ws|sh)|d0000d\.com|d000d\.com|d0o0d\.com|do7go\.com|myvidplay\.com|doodster\.com|d-s\.io|ds2play\.com|doods\.pro|luluvdo\.com|lulustream\.com|luluvid\.com|streamtape\.(com|to|net|xyz)|stape\.fun|strtape\.cloud|streamta\.pe|mixdrop\.(co|to|sx|bz|ag|ch)|upstream\.to|speedfiles\.net|bigwarp\.(io|pro)|gxplayer\.xyz|goodstream\.one|netu\.tv|hqq\.tv|waaw\.to|mp4upload\.com|supervideo\.(tv|cc)|sendvid\.com|vudeo\.(io|net|co)|dropload\.io|vidhide\.(com|pro|vip|pre))$/i;
    const EMBED_PLAYER_PATH = /^\/(e|embed|embed-[a-z0-9_-]+|v|player)(\/|$|\?|\.)/i;
    const NON_STREAMING_HOSTS = /(^|\.)(google\.[a-z.]{2,6}|gstatic\.com|googleapis\.com|googleusercontent\.com|youtube\.com|youtube-nocookie\.com|youtu\.be|bing\.com|duckduckgo\.com|yahoo\.com|ecosia\.org|startpage\.com|brave\.com|wikipedia\.org|wikimedia\.org|reddit\.com|redd\.it|instagram\.com|facebook\.com|fb\.com|messenger\.com|whatsapp\.com|threads\.net|x\.com|twitter\.com|tiktok\.com|twitch\.tv|discord\.com|spotify\.com|netflix\.com|primevideo\.com|disneyplus\.com|crunchyroll\.com|max\.com|hulu\.com|apple\.com|icloud\.com|microsoft\.com|live\.com|office\.com|outlook\.com|github\.com|gitlab\.com|stackoverflow\.com|linkedin\.com|pinterest\.[a-z.]{2,6}|amazon\.[a-z.]{2,6}|ebay\.[a-z.]{2,6}|kleinanzeigen\.de|paypal\.[a-z.]{2,6}|openai\.com|chatgpt\.com|claude\.ai|notion\.so|figma\.com|slack\.com|zoom\.us|dropbox\.com)$/i;
    const CAPTCHA_HOSTS = /(challenges\.cloudflare\.com|hcaptcha\.com|recaptcha\.net|arkoselabs\.com|funcaptcha\.com|geetest\.com|ddos-guard\.net|friendlycaptcha\.com|turnstile)/i;
    const CAPTCHA_PATHS = /(\/cdn-cgi\/|challenge-platform|__cf_chl|\/recaptcha\/|\/captcha(\/|$|\?))/i;
    const CATEGORY_ORDER = ['cold_open', 'recap', 'intro', 'trailer', 'outro', 'post_credits'];
    const TYPES = {
        cold_open: 'Vorlauf',
        recap: 'Rückblick',
        intro: 'Intro',
        trailer: 'Vorschau',
        outro: 'Abspann',
        post_credits: 'Post-Credits'
    };
    const TYPE_COLORS = {
        cold_open: { bg: '#e11d48', hover: '#be123c', border: '#fda4af', chipBg: 'rgba(225, 29, 72, 0.2)', chipText: '#fda4af' },
        recap: { bg: '#d97706', hover: '#b45309', border: '#fcd34d', chipBg: 'rgba(217, 119, 6, 0.2)', chipText: '#fcd34d' },
        intro: { bg: '#ea580c', hover: '#c2410c', border: '#fdba74', chipBg: 'rgba(234, 88, 12, 0.2)', chipText: '#fdba74' },
        trailer: { bg: '#0284c7', hover: '#0369a1', border: '#7dd3fc', chipBg: 'rgba(2, 132, 199, 0.2)', chipText: '#7dd3fc' },
        outro: { bg: '#059669', hover: '#047857', border: '#6ee7b7', chipBg: 'rgba(5, 150, 105, 0.2)', chipText: '#6ee7b7' },
        post_credits: { bg: '#7c3aed', hover: '#6d28d9', border: '#c4b5fd', chipBg: 'rgba(124, 58, 237, 0.2)', chipText: '#c4b5fd' }
    };
    const emptyRangeMap = () => ({ cold_open: null, recap: null, intro: null, trailer: null, outro: null, post_credits: null });

    let database = {};
    let activeVideo = null;
    let activeVideoSrc = '';
    let activeVideoCleanup = null;
    let panel = null;
    let reopenButton = null;
    let floatingSkipButton = null;
    let uiActivated = false;
    let initStarted = false;
    let initRunning = false;
    let wasCaptchaBlocked = false;
    let captchaWaitTimer = null;
    let captchaWakeListenersBound = false;
    let nonHostRetryCount = 0;
    let bridgeSeenFresh = false;
    let lastChildPlayerAt = 0;
    let playerIdleTimer = null;
    let customBtnPos = null;
    let dragSuppressClick = false;
    let profileInput = null;
    let typeSelect = null;
    let startButton = null;
    let endButton = null;
    let saveButton = null;
    let clearManualButton = null;
    let skipButton = null;
    let autoCheckbox = null;
    let autoRecapCheckbox = null;
    let snapZeroCheckbox = null;
    let autoPreviewCheckbox = null;
    let autoOutroCheckbox = null;
    let autoPostCreditsCheckbox = null;
    let autoResumeCheckbox = null;
    let autoLookupCheckbox = null;
    let statusLine = null;
    let rangeLine = null;
    let providerCompareLine = null;
    let contextLine = null;
    let progressBox = null;
    let historyListEl = null;
    let historySummaryEl = null;
    let historyFilter = 'all';
    let historyClearArmed = false;
    let historyClearTimer = null;
    let imdbInput = null;
    let tvdbInput = null;
    let malInput = null;
    let seasonInput = null;
    let episodeInput = null;
    let lookupButton = null;

    let pendingStart = null;
    let pendingEnd = null;
    let skippedRanges = new Set();
    let autoResumedKeys = new Set();
    let currentProfile = '';
    let activePageContext = {};
    let apiRanges = emptyRangeMap();
    let providerCandidates = { cold_open: [], recap: [], intro: [], trailer: [], outro: [], post_credits: [] };
    let segCache = {};
    let idCache = {};
    let watchHistory = {};
    let watchedEpisodes = {};
    let lastHistorySaveAt = 0;
    let lastHistoryPersistJson = '';
    let lastWatchedPersistJson = '';
    let lastPortalDecorateAt = 0;
    let lookupInProgress = false;
    let lastLookupKey = '';
    let lastSkipAt = 0;
    let lastAutoSkipAt = 0;
    let lastAttachedDuration = 0;

    let lastBridgeFingerprint = '';
    let lastSyncedSeason = null;
    let lastSyncedEpisode = null;
    let lastPortalFingerprint = '';
    let lastPortalWriteAt = 0;

    let prefAutoLookup = true;
    let prefAutoSkip = true;
    let prefAutoRecap = true;
    let prefSnapZero = true;
    let prefAutoPreview = false;
    let prefAutoOutro = false;
    let prefAutoPostCredits = false;
    let prefAutoResume = true;

    const log = (...args) => console.info(`[${VERSION_LABEL}]`, ...args);

    function debounce(fn, wait) {
        let timer = null;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), wait);
        };
    }

    async function storageGet(key, fallback) {
        try {
            if (typeof GM !== 'undefined' && typeof GM.getValue === 'function') {
                const value = await GM.getValue(key, fallback);
                return value === undefined ? fallback : value;
            }
            if (typeof GM_getValue === 'function') {
                const value = await Promise.resolve(GM_getValue(key, fallback));
                return value === undefined ? fallback : value;
            }
        } catch (error) {
            console.warn(`[${VERSION_LABEL}] storageGet fehlgeschlagen:`, error);
        }
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch (_) {
            return fallback;
        }
    }

    async function storageSet(key, value) {
        try {
            if (typeof GM !== 'undefined' && typeof GM.setValue === 'function') {
                await GM.setValue(key, value);
                return;
            }
            if (typeof GM_setValue === 'function') {
                await Promise.resolve(GM_setValue(key, value));
                return;
            }
        } catch (error) {
            console.warn(`[${VERSION_LABEL}] storageSet fehlgeschlagen:`, error);
        }
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.warn(`[${VERSION_LABEL}] Speichern fehlgeschlagen:`, error);
        }
    }

    function normalizeProfile(value) {
        return String(value || '').trim().replace(/\s+/g, ' ').slice(0, 100);
    }

    function profileKey(value) {
        return normalizeProfile(value).toLocaleLowerCase('de-DE');
    }

    function isPortalHost(hostname = location.hostname) {
        return PORTAL_HOSTS.test(String(hostname || ''));
    }

    function isKnownHosterHost(hostname = location.hostname) {
        return KNOWN_HOSTER_HOSTS.test(String(hostname || ''));
    }

    function isNonStreamingHost(hostname = location.hostname) {
        const host = String(hostname || '').toLowerCase();
        if (!host) return false;
        return NON_STREAMING_HOSTS.test(host);
    }

    function getReferrerHost() {
        try {
            if (!document.referrer) return '';
            return new URL(document.referrer).hostname.toLowerCase();
        } catch (_) {
            return '';
        }
    }

    function hasStreamingReferrer() {
        const refHost = getReferrerHost();
        if (!refHost) return false;
        return isPortalHost(refHost) || isKnownHosterHost(refHost);
    }

    function isEmbedPlayerPath() {
        try {
            return EMBED_PLAYER_PATH.test(String(location.pathname || ''));
        } catch (_) {
            return false;
        }
    }

    let lastReportedMirrorHost = '';

    function isAllowedStreamingContext(allowBridgeEmbed = false) {
        // Portal (s.to / serienstream.*) ist immer erlaubt (auch wenn man z. B. über Google dorthin geklickt hat).
        if (isPortalHost()) return true;
        // Google, YouTube, Suchmaschinen, Social/Shopping/Mail usw. sofort hart ausschließen.
        if (isNonStreamingHost()) return false;
        const refHost = getReferrerHost();
        // Ein iFrame, das in Google oder einer anderen ausgeschlossenen Seite eingebettet ist, niemals aktivieren.
        if (refHost && isNonStreamingHost(refHost)) return false;
        // Bekannte SerienStream-Hoster aus der festen @match-Allowlist:
        if (isKnownHosterHost()) return true;
        // Rotierende Spiegeldomains, die von s.to / serienstream.* oder einem bekannten Hoster geöffnet/eingebettet wurden:
        if (hasStreamingReferrer()) return true;
        // Rotierende Embed-Player-Mirrors (/e/, /embed/, /embed-*, /v/, /player/) mit unterdrücktem Referrer, wenn eine aktive SerienStream-Bridge vorliegt:
        if ((allowBridgeEmbed || bridgeSeenFresh) && isEmbedPlayerPath()) return true;
        return false;
    }

    function detectPortalHosterIframes() {
        if (!isPortalHost() || isCaptchaOrChallengePage()) return;
        try {
            const iframes = document.querySelectorAll('iframe[src]');
            for (const frame of iframes) {
                const src = String(frame.getAttribute('src') || frame.src || '').trim();
                if (!src || src.startsWith('about:') || src.startsWith('javascript:')) continue;
                let url;
                try { url = new URL(src, location.href); } catch (_) { continue; }
                if (!/^https?:$/i.test(url.protocol)) continue;
                const host = url.hostname.toLowerCase();
                if (!host || isPortalHost(host) || isKnownHosterHost(host)) continue;
                if (CAPTCHA_HOSTS.test(host) || CAPTCHA_PATHS.test(url.pathname + url.search)) continue;
                if (isNonStreamingHost(host)) continue;
                const rect = frame.getBoundingClientRect ? frame.getBoundingClientRect() : null;
                const inPlayerBox = Boolean(frame.closest && frame.closest('.inSiteWebStream, #player, [class*="player"], [id*="player"], [class*="stream"], [id*="stream"]'));
                if (!inPlayerBox && (!rect || rect.width < 280 || rect.height < 160)) continue;
                if (host !== lastReportedMirrorHost) {
                    lastReportedMirrorHost = host;
                    log('Unbekannter Hoster-Mirror auf SerienStream erkannt (ggf. in @match ergänzen):', host);
                    if (statusLine && !hasActiveChildPlayer()) {
                        setStatus(`Hinweis: Neuer Hoster-Mirror „${host}“ auf SerienStream erkannt – nicht in der festen @match-Liste.`);
                    }
                }
                break;
            }
        } catch (_) { /* ignorieren */ }
    }

    function isValidImdb(value) {
        return /^tt\d{7,10}$/i.test(String(value || '').trim());
    }

    function isValidTvdb(value) {
        return /^\d{2,8}$/.test(String(value || '').trim());
    }

    function isValidMal(value) {
        return /^\d{1,10}$/.test(String(value || '').trim());
    }

    function niceSlug(value) {
        return String(value || '')
            .replace(/[-_]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function urlsToInspect() {
        const urls = [location.href];
        const canonical = document.querySelector('link[rel="canonical"]')?.href;
        if (canonical) urls.push(canonical);
        if (document.referrer) urls.push(document.referrer);
        try {
            if (window.top && window.top !== window) urls.push(window.top.location.href);
        } catch (_) { /* Cross-Origin ist erwartbar gesperrt. */ }
        return [...new Set(urls.filter(Boolean))];
    }

    function isPlausibleSeason(n) {
        return Number.isInteger(n) && n >= 1 && n <= 99;
    }

    function isPlausibleEpisode(n) {
        return Number.isInteger(n) && n >= 1 && n <= 2500;
    }

    function parseSeasonEpisodeFromUrl(value) {
        let season = null;
        let episode = null;
        try {
            const url = new URL(value, location.href);
            const qSeason = Number(url.searchParams.get('season') || url.searchParams.get('staffel') || url.searchParams.get('s'));
            const qEpisode = Number(url.searchParams.get('episode') || url.searchParams.get('folge') || url.searchParams.get('ep') || url.searchParams.get('e'));
            if (isPlausibleSeason(qSeason)) season = qSeason;
            if (isPlausibleEpisode(qEpisode)) episode = qEpisode;

            const path = decodeURIComponent(url.pathname || '');
            let match = path.match(/\bs(\d{1,2})[ ._-]*e(\d{1,4})\b/i);
            if (match) {
                const s = Number(match[1]);
                const e = Number(match[2]);
                if (!season && isPlausibleSeason(s)) season = s;
                if (!episode && isPlausibleEpisode(e)) episode = e;
            }
            if (!season || !episode) {
                match = path.match(/(?:staffel|season)[\s/_-]+(\d{1,2})[\s/_-]+(?:episode|folge|ep)[\s/_-]+(\d{1,4})(?:\/|$|\.|\?)/i);
                if (match) {
                    const s = Number(match[1]);
                    const e = Number(match[2]);
                    if (!season && isPlausibleSeason(s)) season = s;
                    if (!episode && isPlausibleEpisode(e)) episode = e;
                }
            }
            if (!season || !episode) {
                match = path.match(/\/(?:staffel|season)[\s/_-]+(\d{1,2})\b[^/]*?\/(?:episode|folge|ep)[\s/_-]+(\d{1,4})(?:\/|$|\.|\?)/i);
                if (match) {
                    const s = Number(match[1]);
                    const e = Number(match[2]);
                    if (!season && isPlausibleSeason(s)) season = s;
                    if (!episode && isPlausibleEpisode(e)) episode = e;
                }
            }
            if (!season) {
                match = path.match(/\/(?:staffel|season)[\s/_-]+(\d{1,2})(?:\/|$|\.|\?)/i);
                if (match && isPlausibleSeason(Number(match[1]))) season = Number(match[1]);
            }
            if (!episode) {
                match = path.match(/\/(?:episode|folge|ep)[\s/_-]+(\d{1,4})(?:\/|$|\.|\?)/i);
                if (match && isPlausibleEpisode(Number(match[1]))) episode = Number(match[1]);
            }
        } catch (_) { /* kein gültiges URL-Format */ }
        return { season, episode };
    }

    function parseSeasonEpisodeFromText(value) {
        const text = String(value || '').trim();
        if (!text) return { season: null, episode: null };
        let season = null;
        let episode = null;
        let match = text.match(/\bs(\d{1,2})[ ._-]*e(\d{1,4})\b/i);
        if (match) {
            const s = Number(match[1]);
            const e = Number(match[2]);
            if (isPlausibleSeason(s)) season = s;
            if (isPlausibleEpisode(e)) episode = e;
        }
        if (!season || !episode) {
            match = text.match(/(?:staffel|season)\s*(\d{1,2})\s*[,|·–\/-]?\s*(?:episode|folge|ep\.?)[\s:]*(\d{1,4})\b/i);
            if (match) {
                const s = Number(match[1]);
                const e = Number(match[2]);
                if (!season && isPlausibleSeason(s)) season = s;
                if (!episode && isPlausibleEpisode(e)) episode = e;
            }
        }
        if (!season || !episode) {
            match = text.match(/\b(\d{1,2})x(\d{1,4})\b/i);
            if (match) {
                const s = Number(match[1]);
                const e = Number(match[2]);
                if (!season && isPlausibleSeason(s) && isPlausibleEpisode(e)) {
                    season = s;
                    episode = e;
                }
            }
        }
        return { season, episode };
    }

    function extractStructuredSeasonEpisode() {
        let season = null;
        let episode = null;
        // 1. JSON-LD (TVEpisode)
        try {
            const scripts = document.querySelectorAll('script[type="application/ld+json"]');
            for (const script of scripts) {
                const parsed = JSON.parse(script.textContent || 'null');
                const items = Array.isArray(parsed) ? parsed : [parsed];
                for (const item of items) {
                    if (!item || typeof item !== 'object') continue;
                    const s = Number(item.partOfSeason?.seasonNumber ?? item.seasonNumber);
                    const e = Number(item.episodeNumber);
                    if (!season && isPlausibleSeason(s)) season = s;
                    if (!episode && isPlausibleEpisode(e)) episode = e;
                }
                if (season && episode) return { season, episode };
            }
        } catch (_) { /* JSON-LD optional */ }

        // 2. Aktive Staffel-/Episoden-Links auf SerienStream / s.to
        try {
            const activeEpLink = document.querySelector('a.active[href*="episode-"], li.active a[href*="episode-"], [aria-current="page"][href*="episode-"], [data-episode-number]');
            if (activeEpLink) {
                const attrE = Number(activeEpLink.getAttribute('data-episode-number') || activeEpLink.getAttribute('data-episode'));
                if (!episode && isPlausibleEpisode(attrE)) episode = attrE;
                if (activeEpLink.getAttribute('href')) {
                    const parsed = parseSeasonEpisodeFromUrl(activeEpLink.href);
                    if (!season && parsed.season) season = parsed.season;
                    if (!episode && parsed.episode) episode = parsed.episode;
                }
            }
            if (!season) {
                const activeSeasonLink = document.querySelector('a.active[href*="staffel-"], li.active a[href*="staffel-"], [aria-current="page"][href*="staffel-"], [data-season-number]');
                if (activeSeasonLink) {
                    const attrS = Number(activeSeasonLink.getAttribute('data-season-number') || activeSeasonLink.getAttribute('data-season'));
                    if (isPlausibleSeason(attrS)) season = attrS;
                    else if (activeSeasonLink.getAttribute('href')) {
                        const parsed = parseSeasonEpisodeFromUrl(activeSeasonLink.href);
                        if (parsed.season) season = parsed.season;
                    }
                }
            }
        } catch (_) { /* ignorieren */ }

        return { season, episode };
    }

    function parseSeasonEpisode(urlSources, textSources = []) {
        let season = null;
        let episode = null;
        // Strikte Priorität: sobald eine Quelle BEIDE Werte liefert, sofort aufhören!
        for (const value of urlSources) {
            if (!value) continue;
            const found = parseSeasonEpisodeFromUrl(value);
            if (found.season && found.episode) return found;
            if (!season && found.season) season = found.season;
            if (!episode && found.episode) episode = found.episode;
        }
        if (season && episode) return { season, episode };

        const structured = extractStructuredSeasonEpisode();
        if (structured.season && structured.episode) return structured;
        if (!season && structured.season) season = structured.season;
        if (!episode && structured.episode) episode = structured.episode;
        if (season && episode) return { season, episode };

        for (const value of textSources) {
            if (!value) continue;
            const found = parseSeasonEpisodeFromText(value);
            if (found.season && found.episode) return found;
            if (!season && found.season) season = found.season;
            if (!episode && found.episode) episode = found.episode;
        }
        return {
            season: isPlausibleSeason(season) ? season : null,
            episode: isPlausibleEpisode(episode) ? episode : null
        };
    }

    function findIdentifierInPage(kind) {
        const links = [...document.querySelectorAll('a[href]')].map(a => a.href);
        const attributes = [...document.querySelectorAll('[data-imdb-id], [data-tvdb-id], [data-mal-id], [data-malid], [data-imdb], [data-tvdb]')]
            .map(el => [
                el.getAttribute('data-imdb-id'),
                el.getAttribute('data-tvdb-id'),
                el.getAttribute('data-mal-id'),
                el.getAttribute('data-malid'),
                el.getAttribute('data-imdb'),
                el.getAttribute('data-tvdb')
            ].filter(Boolean).join(' '));
        const metas = [...document.querySelectorAll('meta')]
            .map(m => `${m.getAttribute('property') || ''} ${m.getAttribute('name') || ''} ${m.content || ''}`);
        const bodyText = document.body?.innerText?.slice(0, 25000) || '';
        const sources = [...links, ...attributes, ...metas, bodyText];

        if (kind === 'imdb') {
            for (const source of links) {
                const match = String(source).match(/imdb\.com\/title\/(tt\d{7,10})/i);
                if (match) return match[1].toLowerCase();
            }
            for (const source of sources) {
                const match = String(source).match(/\b(tt\d{7,10})\b/i);
                if (match) return match[1].toLowerCase();
            }
            return '';
        }
        if (kind === 'tvdb') {
            for (const source of links) {
                const match = String(source).match(/thetvdb\.com\/(?:series|d)\/(?:[^/]*?\/)?(\d{2,8})(?:\D|$)/i);
                if (match) return match[1];
            }
            for (const source of sources) {
                const match = String(source).match(/(?:tvdb|thetvdb)[_-]?(?:id)?["'\s:=]+(\d{2,8})/i);
                if (match) return match[1];
            }
            return '';
        }
        if (kind === 'mal') {
            for (const source of links) {
                const match = String(source).match(/myanimelist\.net\/anime\/(\d{1,10})/i);
                if (match) return match[1];
            }
            for (const source of sources) {
                const match = String(source).match(/(?:mal|malid)[_-]?(?:id)?["'\s:=]+(\d{1,10})/i);
                if (match) return match[1];
            }
            return '';
        }
        return '';
    }

    function guessProfile() {
        const candidates = [];
        for (const value of urlsToInspect()) {
            try {
                const url = new URL(value);
                const parts = url.pathname.split('/').filter(Boolean);
                const streamIndex = parts.findIndex(part => /^(stream)$/i.test(part));
                if (streamIndex >= 0 && parts[streamIndex + 1]) {
                    candidates.push(niceSlug(parts[streamIndex + 1]));
                }
                const seriesIndex = parts.findIndex(part => /^(serie|series|serien|anime)$/i.test(part));
                if (seriesIndex >= 0 && parts[seriesIndex + 1] && !/^stream$/i.test(parts[seriesIndex + 1])) {
                    candidates.push(niceSlug(parts[seriesIndex + 1]));
                }
            } catch (_) { /* ignorieren */ }
        }
        const h1 = document.querySelector('.series-title h1, h1')?.textContent;
        const ogTitle = document.querySelector('meta[property="og:title"]')?.content;
        const rawTitle = h1 || ogTitle || document.title;
        if (rawTitle) {
            candidates.push(String(rawTitle)
                .replace(/\s*[|–-]\s*(VOE|Vidoza|Vidmoly|Filemoon|Doodstream|Streamtape|Luluvdo|SerienStream|s\.to).*$/i, '')
                .replace(/\s*Staffel\s+\d+.*$/i, '')
                .replace(/\s*Season\s+\d+.*$/i, '')
                .replace(/\s*(online ansehen|stream|watch online|kostenlos).*$/i, '')
                .trim());
        }
        return candidates.map(normalizeProfile).find(value => value.length >= 2) || '';
    }

    function collectPageContext() {
        const portal = isPortalHost();
        const urlSources = [location.href];
        const canonical = document.querySelector('link[rel="canonical"]')?.href;
        const ogUrl = document.querySelector('meta[property="og:url"]')?.content;
        if (canonical) urlSources.push(canonical);
        if (ogUrl) urlSources.push(ogUrl);
        try {
            if (window.top && window.top !== window) urlSources.push(window.top.location.href);
        } catch (_) { /* Cross-Origin ist erwartbar gesperrt. */ }

        // Referrer nur heranziehen, wenn er auf ein Portal verweist und die aktuelle URL keine Episode trägt.
        let refUrl = '';
        if (document.referrer) {
            try {
                const ref = new URL(document.referrer);
                if (PORTAL_HOSTS.test(ref.hostname)) refUrl = ref.href;
            } catch (_) { /* ignorieren */ }
        }

        const headings = [...document.querySelectorAll('.hosterSiteTitle, .episodeGermanTitle, .episodeEnglishTitle, h1, h2')]
            .slice(0, 6)
            .map(el => (el.textContent || '').trim())
            .filter(Boolean);
        const ogTitle = document.querySelector('meta[property="og:title"]')?.content || '';
        const textSources = [...headings, ogTitle, document.title].filter(Boolean);

        // Auf Hostern niemals einen alten document.referrer gegenüber eigenen Daten oder Bridge vorziehen.
        let se = parseSeasonEpisode(urlSources, textSources);
        if ((!se.season || !se.episode) && refUrl && !portal) {
            const refSe = parseSeasonEpisodeFromUrl(refUrl);
            if (!se.season && refSe.season) se.season = refSe.season;
            if (!se.episode && refSe.episode) se.episode = refSe.episode;
        }

        return {
            profile: guessProfile(),
            imdb: findIdentifierInPage('imdb'),
            tvdb: findIdentifierInPage('tvdb'),
            mal: findIdentifierInPage('mal'),
            season: se.season,
            episode: se.episode,
            url: location.href,
            origin: location.origin,
            capturedAt: Date.now()
        };
    }

    async function publishPortalContext() {
        if (!isPortalHost()) return;
        const context = collectPageContext();
        if (!(context.profile || context.season || context.episode || context.imdb || context.tvdb || context.mal)) return;
        const existing = await storageGet(BRIDGE_KEY, null);
        const sameSeries = existing && profileKey(existing.profile) && profileKey(existing.profile) === profileKey(context.profile);
        // Auf einer Serien-Übersichtsseite ohne Episode die frisch gespeicherte Folge derselben Serie nicht löschen.
        if (sameSeries && (!context.season || !context.episode) && existing.season && existing.episode && Date.now() - (existing.capturedAt || 0) < BRIDGE_TTL_MS) {
            context.season = existing.season;
            context.episode = existing.episode;
        }
        // Bereits aufgelöste IDs derselben Serie beibehalten.
        if (sameSeries) {
            if (!context.imdb && existing.imdb) context.imdb = existing.imdb;
            if (!context.tvdb && existing.tvdb) context.tvdb = existing.tvdb;
            if (!context.mal && existing.mal) context.mal = existing.mal;
        }
        const fingerprint = [context.profile, context.imdb, context.tvdb, context.mal, context.season, context.episode, context.url].join('|');
        if (fingerprint === lastPortalFingerprint && Date.now() - lastPortalWriteAt < 10000) return;
        lastPortalFingerprint = fingerprint;
        lastPortalWriteAt = Date.now();
        await storageSet(BRIDGE_KEY, context);
        log('Portal-Kontext aktualisiert:', context.profile, `S${context.season || '?'}E${context.episode || '?'}`);
    }

    async function readPortalContext() {
        const bridge = await storageGet(BRIDGE_KEY, null);
        if (!bridge || !bridge.capturedAt) return null;
        if (Date.now() - bridge.capturedAt > BRIDGE_TTL_MS) return null;
        return bridge;
    }

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return '--:--';
        const total = Math.max(0, Math.floor(seconds));
        const hours = Math.floor(total / 3600);
        const minutes = Math.floor((total % 3600) / 60);
        const secs = total % 60;
        return hours > 0
            ? `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
            : `${minutes}:${String(secs).padStart(2, '0')}`;
    }

    function getProfileData(create = true) {
        const key = profileKey(currentProfile);
        if (!key) return null;
        if (!database[key]) {
            if (!create) return null;
            database[key] = { name: currentProfile, intro: null, trailer: null, recap: null, outro: null, episodes: {}, ids: {} };
        }
        if (!database[key].ids) database[key].ids = {};
        if (!database[key].episodes) database[key].episodes = {};
        return database[key];
    }

    function currentEpisodeKey() {
        const s = Number(seasonInput?.value || activePageContext.season || 0);
        const e = Number(episodeInput?.value || activePageContext.episode || 0);
        return s > 0 && e > 0 ? `S${s}E${e}` : '';
    }

    function getManualRange(type) {
        const data = getProfileData(false);
        if (!data) return null;
        const epKey = currentEpisodeKey();
        if (epKey && data.episodes?.[epKey]?.[type]) return data.episodes[epKey][type];
        return data[type] || null;
    }

    function getRange(type) {
        // Manuelle Zeiten haben immer Vorrang vor Datenbankzeiten!
        const manual = getManualRange(type);
        if (manual) return manual;
        const api = apiRanges[type] || null;
        if (!api) return null;
        if (prefSnapZero && (type === 'intro' || type === 'recap') && api.start > 0 && api.start <= 8) {
            return { ...api, originalStart: api.start, start: 0, snappedToZero: true };
        }
        return api;
    }

    function getSelectedRange() {
        return getRange(typeSelect?.value || 'intro');
    }

    function setStatus(message, isError = false) {
        if (!statusLine) return;
        statusLine.textContent = message;
        statusLine.style.color = isError ? '#ff9b9b' : '#b8c7d9';
    }

    function updateContextLine() {
        if (!contextLine) return;
        const s = seasonInput?.value || activePageContext.season || '';
        const e = episodeInput?.value || activePageContext.episode || '';
        const epText = s && e ? `S${String(s).padStart(2, '0')}E${String(e).padStart(2, '0')}` : 'Folge offen';
        const videoText = activeVideo ? `Video ${formatTime(activeVideo.duration)}` : 'Warte auf Video …';
        contextLine.textContent = `${epText} · ${videoText}`;
    }

    function getMountRoot() {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (fsEl) return fsEl;
        if (document.body) return document.body;
        return document.documentElement;
    }

    function mountIntoFullscreenTarget() {
        const root = getMountRoot();
        if (panel && panel.parentElement !== root) root.appendChild(panel);
        if (reopenButton && reopenButton.parentElement !== root) root.appendChild(reopenButton);
        if (floatingSkipButton && floatingSkipButton.parentElement !== root) root.appendChild(floatingSkipButton);
        const toast = document.getElementById('ss-autoskip-toast');
        if (toast && toast.parentElement !== root) root.appendChild(toast);
    }

    function hasActiveChildPlayer() {
        return Date.now() - lastChildPlayerAt < CHILD_ACTIVE_TTL_MS;
    }

    function hideOwnUiForChildPlayer() {
        if (panel) {
            panel.remove();
            panel = null;
            progressBox = null;
            historyListEl = null;
            historySummaryEl = null;
        }
        if (reopenButton) {
            reopenButton.remove();
            reopenButton = null;
        }
        if (floatingSkipButton) {
            floatingSkipButton.remove();
            floatingSkipButton = null;
        }
    }

    function notifyParentPlayerActive() {
        if (window.parent === window) return;
        if (!activeVideo && !isKnownHosterHost()) return;
        if (hasActiveChildPlayer()) return;
        try {
            const payload = { type: FRAME_MSG_TYPE, hasVideo: Boolean(activeVideo), ts: Date.now() };
            window.parent.postMessage(payload, '*');
            if (window.top && window.top !== window.parent) {
                window.top.postMessage(payload, '*');
            }
        } catch (_) { /* Cross-Origin postMessage ignorieren */ }
    }

    function setupCrossFrameDeduplication() {
        window.addEventListener('message', (event) => {
            const data = event?.data;
            if (!data || data.type !== FRAME_MSG_TYPE) return;
            if (event.source === window) return;
            // Ein Kind-Frame mit echtem <video> (oder aktiver Hoster bei fehlendem lokalem Video) hat Vorrang.
            if (data.hasVideo || !activeVideo) {
                lastChildPlayerAt = Date.now();
                hideOwnUiForChildPlayer();
                if (window.parent !== window) {
                    try {
                        window.parent.postMessage({ type: FRAME_MSG_TYPE, hasVideo: Boolean(data.hasVideo), ts: Date.now() }, '*');
                    } catch (_) { /* ignorieren */ }
                }
            }
        });
    }

    function clampButtonPos(left, top, width = 76, height = 28) {
        const maxLeft = Math.max(8, (window.innerWidth || 1280) - width - 8);
        const maxTop = Math.max(8, (window.innerHeight || 720) - height - 8);
        return {
            left: Math.round(Math.min(Math.max(8, left), maxLeft)),
            top: Math.round(Math.min(Math.max(8, top), maxTop))
        };
    }

    function applyButtonPosition(btn) {
        if (!btn) return;
        if (customBtnPos && Number.isFinite(customBtnPos.left) && Number.isFinite(customBtnPos.top)) {
            const rect = btn.getBoundingClientRect();
            const clamped = clampButtonPos(customBtnPos.left, customBtnPos.top, rect.width || 76, rect.height || 28);
            btn.style.setProperty('left', `${clamped.left}px`, 'important');
            btn.style.setProperty('top', `${clamped.top}px`, 'important');
            btn.style.setProperty('right', 'auto', 'important');
            btn.style.setProperty('bottom', 'auto', 'important');
        } else {
            btn.style.removeProperty('left');
            btn.style.removeProperty('bottom');
            btn.style.setProperty('top', '14px', 'important');
            btn.style.setProperty('right', '14px', 'important');
        }
    }

    function applyPanelSide() {
        if (!panel) return;
        if (customBtnPos && Number.isFinite(customBtnPos.left) && customBtnPos.left < (window.innerWidth || 1280) / 2) {
            panel.style.setProperty('left', '14px', 'important');
            panel.style.setProperty('right', 'auto', 'important');
        } else {
            panel.style.removeProperty('left');
            panel.style.setProperty('right', '14px', 'important');
        }
    }

    function markUserActive() {
        if (!reopenButton) return;
        reopenButton.classList.remove('ss-idle');
        clearTimeout(playerIdleTimer);
        playerIdleTimer = setTimeout(() => {
            if (reopenButton && activeVideo && !activeVideo.paused) {
                reopenButton.classList.add('ss-idle');
            }
        }, 3500);
    }

    function attachButtonDrag(btn) {
        let startX = 0;
        let startY = 0;
        let originLeft = 0;
        let originTop = 0;
        let moved = false;
        let dragging = false;

        btn.addEventListener('pointerdown', (event) => {
            if (event.button !== 0) return;
            const rect = btn.getBoundingClientRect();
            startX = event.clientX;
            startY = event.clientY;
            originLeft = rect.left;
            originTop = rect.top;
            moved = false;
            dragging = true;
            btn.setPointerCapture?.(event.pointerId);
            btn.classList.add('ss-dragging');
        });

        btn.addEventListener('pointermove', (event) => {
            if (!dragging) return;
            const dx = event.clientX - startX;
            const dy = event.clientY - startY;
            if (!moved && Math.hypot(dx, dy) > 5) moved = true;
            if (!moved) return;
            const rect = btn.getBoundingClientRect();
            customBtnPos = clampButtonPos(originLeft + dx, originTop + dy, rect.width || 76, rect.height || 28);
            applyButtonPosition(btn);
        });

        const endDrag = (event) => {
            if (!dragging) return;
            dragging = false;
            btn.classList.remove('ss-dragging');
            try { btn.releasePointerCapture?.(event.pointerId); } catch (_) { /* ignorieren */ }
            if (moved && customBtnPos) {
                dragSuppressClick = true;
                setTimeout(() => { dragSuppressClick = false; }, 120);
                storageSet(BTN_POS_KEY, customBtnPos);
            }
        };

        btn.addEventListener('pointerup', endDrag);
        btn.addEventListener('pointercancel', endDrag);
    }

    function ensureToggleButton() {
        if (hasActiveChildPlayer()) {
            hideOwnUiForChildPlayer();
            return;
        }
        uiActivated = true;
        if (panel && panel.isConnected) return;
        if (reopenButton && reopenButton.isConnected) {
            applyButtonPosition(reopenButton);
            return;
        }
        if (document.getElementById('ss-autoskip-toggle')) {
            reopenButton = document.getElementById('ss-autoskip-toggle');
            applyButtonPosition(reopenButton);
            return;
        }
        injectStyles();
        reopenButton = document.createElement('button');
        reopenButton.id = 'ss-autoskip-toggle';
        reopenButton.type = 'button';
        reopenButton.textContent = 'AutoSkip';
        reopenButton.title = 'SerienStream AutoSkip 3.9 öffnen (ziehbar)';
        attachButtonDrag(reopenButton);
        reopenButton.addEventListener('click', (event) => {
            event.stopPropagation();
            if (dragSuppressClick) return;
            reopenButton?.remove();
            reopenButton = null;
            createPanel();
        });
        getMountRoot().appendChild(reopenButton);
        applyButtonPosition(reopenButton);
        markUserActive();
    }

    function ensureFloatingSkipButton(type, range) {
        if (hasActiveChildPlayer() || !range || !activeVideo || (panel && panel.isConnected)) {
            if (floatingSkipButton) {
                floatingSkipButton.remove();
                floatingSkipButton = null;
            }
            return;
        }
        injectStyles();
        if (!floatingSkipButton || !floatingSkipButton.isConnected) {
            floatingSkipButton = document.createElement('button');
            floatingSkipButton.id = 'ss-autoskip-float-skip';
            floatingSkipButton.type = 'button';
            getMountRoot().appendChild(floatingSkipButton);
        }
        const palette = TYPE_COLORS[type] || TYPE_COLORS.intro;
        floatingSkipButton.dataset.ssType = type;
        floatingSkipButton.style.setProperty('background', palette.bg, 'important');
        floatingSkipButton.style.setProperty('border-color', palette.border, 'important');
        floatingSkipButton.textContent = `${TYPES[type]} überspringen (${formatTime(range.end)})`;
        floatingSkipButton.onclick = (event) => {
            event.stopPropagation();
            skipToEnd(type, false);
        };
    }

    function isPlayerIframeContext() {
        try {
            return window !== window.top && window.innerWidth >= 280 && window.innerHeight >= 160;
        } catch (_) {
            return true;
        }
    }

    function injectStyles() {
        if (document.getElementById('ss-autoskip-style')) return;
        const style = document.createElement('style');
        style.id = 'ss-autoskip-style';
        style.textContent = `
            #ss-autoskip-toggle {
                position: fixed !important; top: 14px !important; right: 14px !important; z-index: 2147483647 !important;
                display: inline-flex !important; align-items: center !important; justify-content: center !important;
                visibility: visible !important; pointer-events: auto !important; user-select: none !important; touch-action: none !important;
                background: rgba(11, 15, 20, 0.72) !important; color: #e2e8f0 !important;
                border: 1px solid rgba(148, 163, 184, 0.34) !important; border-radius: 7px !important;
                padding: 6px 10px !important; margin: 0 !important; min-height: 28px !important; min-width: 0 !important;
                font: 600 11.5px/1 Arial, Helvetica, sans-serif !important; letter-spacing: 0.15px !important;
                cursor: grab !important; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35) !important;
                backdrop-filter: blur(8px) !important; -webkit-backdrop-filter: blur(8px) !important;
                opacity: 0.42 !important; transition: opacity 180ms ease, background-color 180ms ease, border-color 180ms ease !important;
            }
            #ss-autoskip-toggle.ss-idle { opacity: 0.18 !important; }
            #ss-autoskip-toggle:hover, #ss-autoskip-toggle:focus-visible, #ss-autoskip-toggle.ss-dragging {
                opacity: 1 !important; background: rgba(15, 23, 42, 0.94) !important; border-color: #38bdf8 !important; color: #f8fafc !important;
            }
            #ss-autoskip-toggle.ss-dragging { cursor: grabbing !important; transition: none !important; }
            #ss-autoskip-float-skip {
                position: fixed !important; right: 16px !important; bottom: 78px !important; z-index: 2147483647 !important;
                display: inline-flex !important; align-items: center !important; justify-content: center !important;
                visibility: visible !important; opacity: 0.95 !important; pointer-events: auto !important;
                background: #ea580c !important; color: #ffffff !important; border: 1px solid #fdba74 !important;
                border-radius: 8px !important; padding: 8px 14px !important; margin: 0 !important;
                font: 700 12.5px/1 Arial, Helvetica, sans-serif !important; cursor: pointer !important;
                box-shadow: 0 6px 18px rgba(0, 0, 0, 0.5) !important; min-height: 34px !important;
            }
            #ss-autoskip-float-skip:hover { background: #c2410c !important; opacity: 1 !important; }
            #ss-autoskip-panel, #ss-autoskip-panel * { box-sizing: border-box !important; font-family: Arial, Helvetica, sans-serif !important; }
            #ss-autoskip-panel {
                position: fixed !important; top: 48px !important; right: 14px !important; z-index: 2147483647 !important;
                width: 312px !important; max-width: calc(100vw - 24px) !important; max-height: calc(100vh - 76px) !important; overflow: auto !important;
                padding: 12px !important; border: 1px solid rgba(148, 163, 184, 0.28) !important; border-radius: 11px !important;
                background: rgba(11, 15, 20, 0.95) !important; color: #f1f5f9 !important;
                backdrop-filter: blur(10px) !important; -webkit-backdrop-filter: blur(10px) !important;
                font-size: 12px !important; line-height: 1.4 !important; box-shadow: 0 12px 30px rgba(0, 0, 0, 0.58) !important;
                text-align: left !important;
            }
            #ss-autoskip-panel .ss-title { display: flex !important; justify-content: space-between !important; align-items: center !important; margin-bottom: 4px !important; font-weight: 700 !important; font-size: 13px !important; color: #f8fafc !important; }
            #ss-autoskip-panel .ss-close { background: transparent !important; color: #94a3b8 !important; border: 0 !important; font-size: 20px !important; cursor: pointer !important; padding: 0 4px !important; min-height: auto !important; line-height: 1 !important; }
            #ss-autoskip-panel .ss-close:hover { color: #fff !important; }
            #ss-autoskip-panel .ss-ctx { font-size: 11px !important; color: #94a3b8 !important; margin-bottom: 8px !important; }
            #ss-autoskip-panel label { display: block !important; margin: 7px 0 3px !important; color: #cbd5e1 !important; font-size: 11.5px !important; font-weight: 600 !important; }
            #ss-autoskip-panel input, #ss-autoskip-panel select {
                width: 100% !important; min-height: 30px !important; padding: 5px 8px !important; border-radius: 6px !important;
                border: 1px solid #334155 !important; background: #161d26 !important; color: #f8fafc !important; font-size: 12px !important;
            }
            #ss-autoskip-panel input:focus, #ss-autoskip-panel select:focus { outline: none !important; border-color: #38bdf8 !important; }
            #ss-autoskip-panel button {
                border: 0 !important; border-radius: 7px !important; padding: 6px 9px !important;
                background: #253244 !important; color: #f1f5f9 !important; cursor: pointer !important;
                font-weight: 600 !important; font-size: 11.5px !important; min-height: 30px !important;
                transition: background-color 140ms ease !important;
            }
            #ss-autoskip-panel button:hover:not(:disabled) { background: #33465f !important; }
            #ss-autoskip-panel button:disabled { opacity: 0.45 !important; cursor: not-allowed !important; }
            #ss-autoskip-panel .ss-row { display: flex !important; gap: 6px !important; margin-top: 7px !important; }
            #ss-autoskip-panel .ss-row button { flex: 1 !important; }
            #ss-autoskip-panel .ss-grid { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 7px !important; }
            #ss-autoskip-panel .ss-primary { background: #0f766e !important; }
            #ss-autoskip-panel .ss-primary:hover:not(:disabled) { background: #0d9488 !important; }
            #ss-autoskip-panel .ss-danger { background: #3f1d24 !important; color: #fda4af !important; }
            #ss-autoskip-panel .ss-danger:hover:not(:disabled) { background: #5a2530 !important; }
            #ss-autoskip-panel .ss-db { width: 100% !important; margin-top: 8px !important; background: #0369a1 !important; }
            #ss-autoskip-panel .ss-db:hover:not(:disabled) { background: #0284c7 !important; }
            #ss-autoskip-panel .ss-main-skip { width: 100% !important; margin-top: 8px !important; background: #c2410c !important; font-size: 12px !important; min-height: 34px !important; }
            #ss-autoskip-panel .ss-main-skip.ss-active-range { background: #ea580c !important; box-shadow: 0 0 0 2px rgba(251, 146, 60, 0.5) !important; }
            #ss-autoskip-panel .ss-small { margin-top: 7px !important; color: #94a3b8 !important; font-size: 11px !important; }
            #ss-autoskip-panel .ss-range { margin-top: 8px !important; color: #e2e8f0 !important; font-size: 11.5px !important; padding: 6px 8px !important; border-radius: 6px !important; background: #131a23 !important; border: 1px solid #1f2937 !important; display: flex !important; flex-direction: column !important; gap: 5px !important; }
            #ss-autoskip-panel .ss-seg-row { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 6px !important; }
            #ss-autoskip-panel .ss-seg-left { display: flex !important; align-items: center !important; gap: 6px !important; min-width: 0 !important; }
            #ss-autoskip-panel .ss-seg-tag { padding: 2px 6px !important; border-radius: 4px !important; font-size: 10.5px !important; font-weight: 700 !important; white-space: nowrap !important; }
            #ss-autoskip-panel .ss-seg-time { font-family: ui-monospace, monospace !important; font-size: 11px !important; color: #e2e8f0 !important; white-space: nowrap !important; }
            #ss-autoskip-panel .ss-seg-src { font-size: 10px !important; color: #64748b !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; }
            #ss-autoskip-panel .ss-seg-btn { padding: 3px 7px !important; min-height: 22px !important; font-size: 10.5px !important; border-radius: 5px !important; flex-shrink: 0 !important; }
            #ss-autoskip-panel .ss-check { display: flex !important; align-items: center !important; gap: 7px !important; margin-top: 6px !important; font-weight: 400 !important; cursor: pointer !important; }
            #ss-autoskip-panel .ss-check input { width: auto !important; min-height: auto !important; margin: 0 !important; }
            #ss-autoskip-panel .ss-section { margin-top: 10px !important; padding-top: 9px !important; border-top: 1px solid #1f2937 !important; }
            #ss-autoskip-panel .ss-progress-box { margin: 6px 0 8px !important; padding: 7px 8px !important; border-radius: 7px !important; background: #131a23 !important; border: 1px solid #1f2937 !important; }
            #ss-autoskip-panel .ss-progress-top { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 6px !important; margin-bottom: 5px !important; font-size: 11px !important; color: #cbd5e1 !important; }
            #ss-autoskip-panel .ss-bar-track { width: 100% !important; height: 4px !important; border-radius: 999px !important; background: #1f2937 !important; overflow: hidden !important; }
            #ss-autoskip-panel .ss-bar-fill { height: 100% !important; border-radius: 999px !important; background: #38bdf8 !important; transition: width 180ms ease !important; }
            #ss-autoskip-panel .ss-bar-fill.ss-watched { background: #10b981 !important; }
            #ss-autoskip-panel .ss-hist-filters { display: flex !important; gap: 4px !important; margin: 6px 0 !important; }
            #ss-autoskip-panel .ss-hist-filter { flex: 1 !important; min-height: 24px !important; padding: 3px 6px !important; font-size: 10.5px !important; border-radius: 6px !important; background: #161d26 !important; color: #94a3b8 !important; border: 1px solid #263241 !important; }
            #ss-autoskip-panel .ss-hist-filter.ss-active { background: #0f2940 !important; color: #7dd3fc !important; border-color: #0284c7 !important; }
            #ss-autoskip-panel .ss-hist-list { display: flex !important; flex-direction: column !important; gap: 6px !important; max-height: 210px !important; overflow-y: auto !important; padding-right: 2px !important; }
            #ss-autoskip-panel .ss-hist-item { padding: 6px 7px !important; border-radius: 6px !important; background: #131a23 !important; border: 1px solid #1f2937 !important; }
            #ss-autoskip-panel .ss-hist-head { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 6px !important; margin-bottom: 3px !important; }
            #ss-autoskip-panel .ss-hist-title { font-size: 11px !important; font-weight: 700 !important; color: #f1f5f9 !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; min-width: 0 !important; }
            #ss-autoskip-panel .ss-hist-badge { font-size: 10px !important; font-weight: 700 !important; padding: 1px 5px !important; border-radius: 4px !important; white-space: nowrap !important; flex-shrink: 0 !important; }
            #ss-autoskip-panel .ss-hist-badge.ss-watched { background: rgba(16, 185, 129, 0.2) !important; color: #6ee7b7 !important; }
            #ss-autoskip-panel .ss-hist-badge.ss-partial { background: rgba(56, 189, 248, 0.18) !important; color: #7dd3fc !important; }
            #ss-autoskip-panel .ss-hist-meta { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 6px !important; margin-top: 4px !important; font-size: 10px !important; color: #64748b !important; }
            #ss-autoskip-panel .ss-hist-actions { display: flex !important; gap: 3px !important; flex-shrink: 0 !important; }
            #ss-autoskip-panel .ss-hist-btn { min-height: 20px !important; padding: 2px 6px !important; font-size: 10px !important; border-radius: 4px !important; }
            .ss-ep-badge { display: inline-flex !important; align-items: center !important; margin-left: 6px !important; padding: 1px 5px !important; border-radius: 4px !important; font: 700 10px/1.25 Arial, sans-serif !important; vertical-align: middle !important; letter-spacing: 0.1px !important; pointer-events: none !important; }
            .ss-ep-badge.ss-ep-watched { background: rgba(16, 185, 129, 0.22) !important; color: #34d399 !important; border: 1px solid rgba(16, 185, 129, 0.4) !important; }
            .ss-ep-badge.ss-ep-partial { background: rgba(56, 189, 248, 0.18) !important; color: #38bdf8 !important; border: 1px solid rgba(56, 189, 248, 0.35) !important; }
            #ss-autoskip-toast {
                position: fixed !important; left: 50% !important; bottom: 82px !important; transform: translateX(-50%) !important;
                z-index: 2147483647 !important; padding: 7px 13px !important; border-radius: 8px !important;
                color: #fff !important; background: rgba(11, 15, 20, 0.94) !important; border: 1px solid #334155 !important;
                font: 600 12px Arial, sans-serif !important; box-shadow: 0 6px 20px rgba(0,0,0,.5) !important; pointer-events: none !important;
            }
        `;
        (document.head || document.documentElement).appendChild(style);
    }

    function showToast(message) {
        let toast = document.getElementById('ss-autoskip-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'ss-autoskip-toast';
            getMountRoot().appendChild(toast);
        } else if (toast.parentElement !== getMountRoot()) {
            getMountRoot().appendChild(toast);
        }
        toast.textContent = message;
        toast.hidden = false;
        clearTimeout(showToast.timer);
        showToast.timer = setTimeout(() => toast?.remove(), 2400);
    }

    async function persistDatabase() {
        database._lastProfile = currentProfile;
        await storageSet(DB_KEY, database);
    }

    function formatRelativeTime(ts) {
        if (!ts) return '';
        const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
        if (diffSec < 60) return 'Gerade eben';
        const diffMin = Math.floor(diffSec / 60);
        if (diffMin < 60) return `vor ${diffMin} Min.`;
        const diffHours = Math.floor(diffMin / 60);
        if (diffHours < 24) return `vor ${diffHours} Std.`;
        const d = new Date(ts);
        const now = new Date();
        const y = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
        if (d.toDateString() === y.toDateString()) return 'Gestern';
        return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.`;
    }

    function getHistoryKey(profile = currentProfile, season = null, episode = null) {
        const pKey = profileKey(profile);
        if (!pKey) return '';
        const s = Number(season || 0);
        const e = Number(episode || 0);
        if (s > 0 && e > 0) return `${pKey}|S${s}E${e}`;
        return `${pKey}|${location.pathname || 'unknown'}`;
    }

    function getCurrentHistoryIdentity() {
        const ids = readProfileFields();
        const profile = normalizeProfile(currentProfile || activePageContext.profile || '');
        if (!profile) return null;
        const season = Number(ids.season || activePageContext.season || 0) || null;
        const episode = Number(ids.episode || activePageContext.episode || 0) || null;
        const key = getHistoryKey(profile, season, episode);
        if (!key) return null;
        return { key, profile, profileKey: profileKey(profile), season, episode };
    }

    function isPortalUrl(urlStr) {
        try {
            const u = new URL(urlStr);
            return PORTAL_HOSTS.test(u.hostname);
        } catch (_) {
            return false;
        }
    }

    function pruneHistoryMap(map) {
        const entries = Object.entries(map || {})
            .filter(([, v]) => v && typeof v === 'object' && v.profile);
        if (entries.length <= HISTORY_MAX_ENTRIES) return Object.fromEntries(entries);
        entries.sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
        return Object.fromEntries(entries.slice(0, HISTORY_MAX_ENTRIES));
    }

    async function persistHistory() {
        watchHistory = pruneHistoryMap(watchHistory);
        const snap = JSON.stringify(watchHistory);
        if (snap === lastHistoryPersistJson) return;
        lastHistoryPersistJson = snap;
        await storageSet(HISTORY_KEY, watchHistory);
        if (isPortalHost()) decoratePortalEpisodeLinks(true);
    }

    async function persistWatched() {
        const snap = JSON.stringify(watchedEpisodes);
        if (snap === lastWatchedPersistJson) return;
        lastWatchedPersistJson = snap;
        await storageSet(WATCHED_KEY, watchedEpisodes);
        if (isPortalHost()) decoratePortalEpisodeLinks(true);
    }

    function isSamePageUrl(urlA, urlB) {
        try {
            const a = new URL(urlA);
            const b = new URL(urlB);
            return a.origin === b.origin && a.pathname === b.pathname;
        } catch (_) {
            return false;
        }
    }

    async function recordWatchProgress(force = false, ended = false, isUserSeek = false) {
        if (!activeVideo) return;
        const ident = getCurrentHistoryIdentity();
        if (!ident) return;
        const duration = Number(activeVideo.duration);
        const position = Math.max(0, Number(activeVideo.currentTime || 0));
        if (!Number.isFinite(duration) || duration < 15) return;
        if (!ended && !force && position < 1) return;

        const now = Date.now();
        if (!force && !ended && now - lastHistorySaveAt < HISTORY_SAVE_INTERVAL_MS) return;

        const existing = watchHistory[ident.key] || null;
        const prevPos = Number(existing?.positionSec || 0);
        const justAutoSkipped = (now - lastAutoSkipAt) < 3000;

        // Fortschrittsschutz: niemals einen bereits höheren Stand (z. B. 12:30) durch einen
        // AutoSkip-Sprung (0:00 -> 2:05), Player-Reload oder pagehide auf 0:00 / Intro-Ende zurücksetzen!
        if (!ended && existing && prevPos > 15 && position < prevPos - 5) {
            if (justAutoSkipped) return;
            if (!isUserSeek && position < 15 && prevPos > 25) return;
            if (!isUserSeek && position < prevPos - 20) return;
            if (position <= 3 && prevPos > 20) return;
        }

        lastHistorySaveAt = now;
        const safePos = ended ? duration : Math.min(position, duration);
        const percent = Math.max(0, Math.min(100, Math.round((safePos / duration) * 100)));
        const reachedEnd = ended || percent >= 90 || (duration >= 120 && duration - safePos <= 45);
        const watched = reachedEnd || Boolean(existing?.watched && safePos > duration * 0.85);

        const candidateUrl = activePageContext.url || location.href;
        const bestUrl = isPortalUrl(candidateUrl)
            ? candidateUrl
            : (existing?.url && isPortalUrl(existing.url) ? existing.url : candidateUrl);

        watchHistory[ident.key] = {
            key: ident.key,
            profile: ident.profile,
            profileKey: ident.profileKey,
            season: ident.season,
            episode: ident.episode,
            positionSec: Number(safePos.toFixed(1)),
            durationSec: Number(duration.toFixed(1)),
            percent,
            watched,
            url: bestUrl || '',
            updatedAt: now
        };
        await persistHistory();
        if (watched) {
            watchedEpisodes[ident.key] = {
                key: ident.key,
                profile: ident.profile,
                profileKey: ident.profileKey,
                season: ident.season,
                episode: ident.episode,
                url: bestUrl || '',
                watchedAt: watchedEpisodes[ident.key]?.watchedAt || now
            };
            await persistWatched();
        }
        refreshCurrentProgressUI();
        refreshHistoryListUI();
    }

    async function toggleEntryWatched(key) {
        const hEntry = watchHistory[key] || null;
        const wEntry = watchedEpisodes[key] || null;
        if (!hEntry && !wEntry) return;
        const currentlyWatched = Boolean(wEntry || hEntry?.watched);
        const nextWatched = !currentlyWatched;
        const now = Date.now();

        if (nextWatched) {
            const base = hEntry || wEntry;
            watchedEpisodes[key] = {
                key,
                profile: base.profile,
                profileKey: base.profileKey || profileKey(base.profile),
                season: base.season || null,
                episode: base.episode || null,
                url: base.url || '',
                watchedAt: now
            };
            if (hEntry) {
                hEntry.watched = true;
                if (hEntry.durationSec > 0 && hEntry.percent < 90) {
                    hEntry.positionSec = hEntry.durationSec;
                    hEntry.percent = 100;
                }
                hEntry.updatedAt = now;
            }
        } else {
            delete watchedEpisodes[key];
            if (hEntry) {
                hEntry.watched = false;
                if (hEntry.percent >= 90) {
                    hEntry.positionSec = 0;
                    hEntry.percent = 0;
                }
                hEntry.updatedAt = now;
            }
        }
        await Promise.all([persistHistory(), persistWatched()]);
        refreshCurrentProgressUI();
        refreshHistoryListUI();
        showToast(nextWatched ? 'Als gesehen markiert' : 'Als ungesehen markiert');
    }

    async function toggleCurrentEpisodeWatched() {
        const ident = getCurrentHistoryIdentity();
        if (!ident) {
            setStatus('Bitte zuerst Seriennamen & Folge erkennen lassen.', true);
            return;
        }
        if (!watchHistory[ident.key] && !watchedEpisodes[ident.key]) {
            const dur = Number.isFinite(activeVideo?.duration) && activeVideo.duration > 0 ? activeVideo.duration : 0;
            const candidateUrl = activePageContext.url || location.href;
            const bestUrl = isPortalUrl(candidateUrl) ? candidateUrl : candidateUrl;
            const now = Date.now();
            watchedEpisodes[ident.key] = {
                key: ident.key,
                profile: ident.profile,
                profileKey: ident.profileKey,
                season: ident.season,
                episode: ident.episode,
                url: bestUrl,
                watchedAt: now
            };
            watchHistory[ident.key] = {
                key: ident.key,
                profile: ident.profile,
                profileKey: ident.profileKey,
                season: ident.season,
                episode: ident.episode,
                positionSec: dur,
                durationSec: dur,
                percent: 100,
                watched: true,
                url: bestUrl,
                updatedAt: now
            };
            await Promise.all([persistHistory(), persistWatched()]);
            refreshCurrentProgressUI();
            refreshHistoryListUI();
            showToast('Als gesehen markiert');
            return;
        }
        await toggleEntryWatched(ident.key);
    }

    function resumeFromEntry(entry) {
        if (!entry) return;
        const ident = getCurrentHistoryIdentity();
        const sameEpisode = ident && (
            ident.key === entry.key ||
            (ident.profileKey && ident.profileKey === entry.profileKey && ident.season === entry.season && ident.episode === entry.episode)
        );
        if (sameEpisode && activeVideo && Number.isFinite(entry.positionSec) && entry.positionSec > 0) {
            const dur = Number.isFinite(activeVideo.duration) && activeVideo.duration > 0 ? activeVideo.duration : entry.positionSec + 1;
            const target = Math.min(entry.positionSec, Math.max(0, dur - 1));
            lastSkipAt = Date.now();
            activeVideo.currentTime = target;
            activeVideo.play?.().catch(() => {});
            showToast(`Weiter bei ${formatTime(target)}`);
            setStatus(`Fortgesetzt bei ${formatTime(target)}.`);
            return;
        }
        // Niemals die bereits geöffnete Seite neu laden!
        if (sameEpisode || (entry.url && isSamePageUrl(entry.url, location.href))) {
            showToast('Folge ist bereits geöffnet');
            return;
        }
        if (entry.url && /^https?:\/\//i.test(entry.url)) {
            if (isPortalHost() || !isPortalUrl(entry.url)) {
                location.href = entry.url;
            } else if (window.top) {
                try { window.top.location.href = entry.url; }
                catch (_) { location.href = entry.url; }
            }
        }
    }

    function refreshCurrentProgressUI() {
        if (!progressBox) return;
        progressBox.textContent = '';
        const ident = getCurrentHistoryIdentity();
        const entry = ident ? watchHistory[ident.key] : null;
        const isWatched = Boolean(ident && (watchedEpisodes[ident.key] || entry?.watched));
        const liveDur = Number.isFinite(activeVideo?.duration) && activeVideo.duration > 0 ? activeVideo.duration : 0;
        const livePos = activeVideo ? Math.max(0, Number(activeVideo.currentTime || 0)) : 0;
        const showDur = entry?.durationSec || liveDur;
        const showPos = entry ? entry.positionSec : livePos;
        const percent = entry
            ? entry.percent
            : (isWatched ? 100 : (showDur > 0 ? Math.min(100, Math.round((showPos / showDur) * 100)) : 0));

        const top = document.createElement('div');
        top.className = 'ss-progress-top';

        const label = document.createElement('span');
        label.style.cssText = 'overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;';
        if (isWatched) {
            label.textContent = (entry && entry.durationSec > 0)
                ? `✓ Gesehen · ${percent}% (${formatTime(showPos)} / ${formatTime(showDur)})`
                : '✓ Bereits gesehen';
            label.style.setProperty('color', '#6ee7b7', 'important');
        } else if (entry && entry.positionSec >= 5) {
            label.textContent = showDur > 0
                ? `Bei ${formatTime(entry.positionSec)} / ${formatTime(showDur)} (${percent}%)`
                : `Bei ${formatTime(entry.positionSec)}`;
        } else {
            label.textContent = 'Noch nicht begonnen';
            label.style.setProperty('color', '#94a3b8', 'important');
        }
        top.appendChild(label);

        const actions = document.createElement('div');
        actions.style.cssText = 'display:flex!important;gap:4px!important;flex-shrink:0!important;';

        // „Weiter“ nur anbieten, solange tatsächlich eine gespeicherte Position im Verlauf existiert.
        if (entry && !isWatched && entry.positionSec >= 15 && activeVideo && Math.abs(livePos - entry.positionSec) > 10) {
            const resumeBtn = document.createElement('button');
            resumeBtn.type = 'button';
            resumeBtn.className = 'ss-hist-btn';
            resumeBtn.textContent = `Weiter (${formatTime(entry.positionSec)})`;
            resumeBtn.style.setProperty('background', '#0284c7', 'important');
            resumeBtn.style.setProperty('color', '#fff', 'important');
            resumeBtn.addEventListener('click', () => resumeFromEntry(entry));
            actions.appendChild(resumeBtn);
        }

        const markBtn = document.createElement('button');
        markBtn.type = 'button';
        markBtn.className = 'ss-hist-btn';
        markBtn.textContent = isWatched ? 'Offen' : '✓ Gesehen';
        markBtn.title = isWatched ? 'Als ungesehen markieren' : 'Diese Folge als gesehen markieren';
        markBtn.style.setProperty('background', isWatched ? '#1e293b' : '#065f46', 'important');
        markBtn.style.setProperty('color', isWatched ? '#cbd5e1' : '#d1fae5', 'important');
        markBtn.addEventListener('click', toggleCurrentEpisodeWatched);
        actions.appendChild(markBtn);

        top.appendChild(actions);

        const track = document.createElement('div');
        track.className = 'ss-bar-track';
        const fill = document.createElement('div');
        fill.className = 'ss-bar-fill' + (isWatched ? ' ss-watched' : '');
        fill.style.setProperty('width', `${Math.max(0, Math.min(100, percent))}%`, 'important');
        track.appendChild(fill);

        progressBox.appendChild(top);
        progressBox.appendChild(track);
    }

    function refreshHistoryListUI() {
        const histEntries = Object.values(watchHistory || {}).filter(e => e && e.profile);
        const watchedKeys = new Set([
            ...Object.keys(watchedEpisodes || {}).filter(k => watchedEpisodes[k]?.profile),
            ...histEntries.filter(e => e.watched).map(e => e.key)
        ]);
        if (historySummaryEl) {
            historySummaryEl.textContent = `Verlauf (${histEntries.length}) · Gesehen (${watchedKeys.size})`;
        }
        if (!historyListEl) return;
        historyListEl.textContent = '';

        let filtered = [];
        if (historyFilter === 'watched') {
            filtered = [...watchedKeys]
                .map(k => {
                    const h = watchHistory[k];
                    const w = watchedEpisodes[k];
                    return {
                        key: k,
                        profile: h?.profile || w?.profile || '',
                        profileKey: h?.profileKey || w?.profileKey || '',
                        season: h?.season ?? w?.season ?? null,
                        episode: h?.episode ?? w?.episode ?? null,
                        positionSec: h ? h.positionSec : 0,
                        durationSec: h ? h.durationSec : 0,
                        percent: 100,
                        watched: true,
                        hasSavedTime: Boolean(h && h.durationSec > 0),
                        url: h?.url || w?.url || '',
                        updatedAt: h?.updatedAt || w?.watchedAt || 0
                    };
                })
                .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
                .slice(0, 50);
        } else if (historyFilter === 'partial') {
            filtered = histEntries
                .filter(e => !watchedKeys.has(e.key) && (e.positionSec || 0) >= 5)
                .map(e => ({ ...e, hasSavedTime: true }))
                .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
                .slice(0, 30);
        } else {
            filtered = histEntries
                .map(e => ({ ...e, watched: watchedKeys.has(e.key), hasSavedTime: true }))
                .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
                .slice(0, 30);
        }

        if (!filtered.length) {
            const empty = document.createElement('div');
            if (historyFilter === 'all') {
                empty.textContent = watchedKeys.size > 0
                    ? `Verlauf ist leer – keine alten Zeitsprünge mehr. Deine ${watchedKeys.size} gesehenen Folgen bleiben im Tab „Gesehen“ erhalten.`
                    : 'Noch kein Verlauf gespeichert – starte eine Folge, um den Fortschritt aufzuzeichnen.';
            } else if (historyFilter === 'watched') {
                empty.textContent = 'Noch keine Folge als gesehen markiert.';
            } else {
                empty.textContent = 'Keine angefangenen Folgen.';
            }
            empty.style.cssText = 'font-size:11px!important;color:#64748b!important;padding:4px 0!important;';
            historyListEl.appendChild(empty);
            return;
        }

        const currentIdent = getCurrentHistoryIdentity();
        for (const entry of filtered) {
            const card = document.createElement('div');
            card.className = 'ss-hist-item';

            const head = document.createElement('div');
            head.className = 'ss-hist-head';

            const title = document.createElement('span');
            title.className = 'ss-hist-title';
            const epLabel = entry.season && entry.episode
                ? `S${String(entry.season).padStart(2, '0')}E${String(entry.episode).padStart(2, '0')}`
                : '';
            title.textContent = epLabel ? `${entry.profile} · ${epLabel}` : entry.profile;
            title.title = title.textContent;

            const badge = document.createElement('span');
            badge.className = 'ss-hist-badge ' + (entry.watched ? 'ss-watched' : 'ss-partial');
            badge.textContent = entry.watched ? '✓ Gesehen' : `${entry.percent || 0}%`;

            head.appendChild(title);
            head.appendChild(badge);

            const track = document.createElement('div');
            track.className = 'ss-bar-track';
            const fill = document.createElement('div');
            fill.className = 'ss-bar-fill' + (entry.watched ? ' ss-watched' : '');
            fill.style.setProperty('width', `${Math.max(0, Math.min(100, entry.percent || 0))}%`, 'important');
            track.appendChild(fill);

            const meta = document.createElement('div');
            meta.className = 'ss-hist-meta';

            const info = document.createElement('span');
            const rel = formatRelativeTime(entry.updatedAt);
            if (entry.hasSavedTime && entry.durationSec > 0) {
                const posText = `${formatTime(entry.positionSec)} / ${formatTime(entry.durationSec)}`;
                info.textContent = rel ? `${posText} · ${rel}` : posText;
            } else {
                info.textContent = rel ? `Gesehen · ${rel}` : 'Gesehen (ohne Zeitmarke)';
            }

            const actions = document.createElement('div');
            actions.className = 'ss-hist-actions';

            const isCurrent = currentIdent && currentIdent.key === entry.key;
            if (entry.hasSavedTime && isCurrent && activeVideo) {
                const goBtn = document.createElement('button');
                goBtn.type = 'button';
                goBtn.className = 'ss-hist-btn';
                goBtn.textContent = 'Weiter';
                goBtn.style.setProperty('background', '#0369a1', 'important');
                goBtn.style.setProperty('color', '#fff', 'important');
                goBtn.addEventListener('click', () => resumeFromEntry(entry));
                actions.appendChild(goBtn);
            } else if (!isCurrent && entry.url && /^https?:\/\//i.test(entry.url)) {
                const openBtn = document.createElement('button');
                openBtn.type = 'button';
                openBtn.className = 'ss-hist-btn';
                openBtn.textContent = 'Öffnen';
                openBtn.style.setProperty('background', '#0369a1', 'important');
                openBtn.style.setProperty('color', '#fff', 'important');
                openBtn.addEventListener('click', () => resumeFromEntry(entry));
                actions.appendChild(openBtn);
            }

            const checkBtn = document.createElement('button');
            checkBtn.type = 'button';
            checkBtn.className = 'ss-hist-btn';
            checkBtn.textContent = entry.watched ? '↺' : '✓';
            checkBtn.title = entry.watched ? 'Als ungesehen markieren' : 'Als gesehen markieren';
            checkBtn.addEventListener('click', () => toggleEntryWatched(entry.key));
            actions.appendChild(checkBtn);

            if (historyFilter !== 'watched' && watchHistory[entry.key]) {
                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'ss-hist-btn';
                delBtn.textContent = '×';
                delBtn.title = 'Zeit aus Verlauf entfernen (Gesehen bleibt erhalten)';
                delBtn.style.setProperty('background', '#3f1d24', 'important');
                delBtn.style.setProperty('color', '#fda4af', 'important');
                delBtn.addEventListener('click', async () => {
                    delete watchHistory[entry.key];
                    await persistHistory();
                    refreshCurrentProgressUI();
                    refreshHistoryListUI();
                });
                actions.appendChild(delBtn);
            }

            meta.appendChild(info);
            meta.appendChild(actions);

            card.appendChild(head);
            card.appendChild(track);
            card.appendChild(meta);
            historyListEl.appendChild(card);
        }
    }

    function decoratePortalEpisodeLinks(force = false) {
        if (!isPortalHost() || isCaptchaOrChallengePage()) return;
        const now = Date.now();
        if (!force && now - lastPortalDecorateAt < 1200) return;
        lastPortalDecorateAt = now;
        const pageProfile = guessProfile();
        const pKey = profileKey(pageProfile);
        if (!pKey) return;
        injectStyles();

        const links = document.querySelectorAll('a[href*="/episode-"], a[href*="/folge-"]');
        for (const link of links) {
            if (!link.href) continue;
            const parsed = parseSeasonEpisodeFromUrl(link.href);
            if (!parsed.season || !parsed.episode) continue;
            const linkProfileMatch = link.href.match(/\/(?:serie|anime)(?:\/stream)?\/([^/]+)/i);
            const linkProfile = linkProfileMatch ? niceSlug(linkProfileMatch[1]) : pageProfile;
            const entryKey = getHistoryKey(linkProfile || pageProfile, parsed.season, parsed.episode);
            const entry = watchHistory[entryKey];
            const isWatched = Boolean(watchedEpisodes[entryKey] || entry?.watched);
            const existingBadge = link.querySelector('.ss-ep-badge');

            if (!isWatched && (!entry || (entry.positionSec || 0) < 5)) {
                if (existingBadge) existingBadge.remove();
                continue;
            }
            const nextText = isWatched ? '✓' : `${entry.percent || 0}%`;
            const nextTitle = isWatched
                ? (entry && entry.durationSec > 0 ? `Gesehen (${formatTime(entry.positionSec)} / ${formatTime(entry.durationSec)})` : 'Bereits gesehen')
                : `Bis ${formatTime(entry.positionSec)} / ${formatTime(entry.durationSec)} geschaut (${entry.percent || 0}%)`;
            const nextCls = 'ss-ep-badge ' + (isWatched ? 'ss-ep-watched' : 'ss-ep-partial');

            if (existingBadge) {
                if (existingBadge.textContent !== nextText) existingBadge.textContent = nextText;
                if (existingBadge.className !== nextCls) existingBadge.className = nextCls;
                existingBadge.title = nextTitle;
            } else {
                const badge = document.createElement('span');
                badge.className = nextCls;
                badge.textContent = nextText;
                badge.title = nextTitle;
                link.appendChild(badge);
            }
        }
    }

    function readProfileFields() {
        const data = getProfileData(false) || {};
        return {
            imdb: (imdbInput ? imdbInput.value : (activePageContext.imdb || data.ids?.imdb || '')).trim(),
            tvdb: (tvdbInput ? tvdbInput.value : (activePageContext.tvdb || data.ids?.tvdb || '')).trim(),
            mal: (malInput ? malInput.value : (activePageContext.mal || data.ids?.mal || '')).trim(),
            season: Number((seasonInput && seasonInput.value) ? seasonInput.value : (activePageContext.season || data.season || 0)),
            episode: Number((episodeInput && episodeInput.value) ? episodeInput.value : (activePageContext.episode || data.episode || 0))
        };
    }

    async function saveProfileFields() {
        if (!currentProfile) return;
        const data = getProfileData(true);
        // Nur von Feldern lesen, wenn das Panel wirklich offen ist – sonst niemals bestehende Staffel/Folge/IDs löschen!
        data.ids = {
            imdb: (imdbInput ? imdbInput.value : (activePageContext.imdb || data.ids?.imdb || '')).trim(),
            tvdb: (tvdbInput ? tvdbInput.value : (activePageContext.tvdb || data.ids?.tvdb || '')).trim(),
            mal: (malInput ? malInput.value : (activePageContext.mal || data.ids?.mal || '')).trim()
        };
        const nextSeason = seasonInput ? (Number(seasonInput.value || 0) || null) : (activePageContext.season || data.season || null);
        const nextEpisode = episodeInput ? (Number(episodeInput.value || 0) || null) : (activePageContext.episode || data.episode || null);
        data.season = isPlausibleSeason(nextSeason) ? nextSeason : null;
        data.episode = isPlausibleEpisode(nextEpisode) ? nextEpisode : null;
        activePageContext = {
            ...activePageContext,
            imdb: data.ids.imdb || activePageContext.imdb,
            tvdb: data.ids.tvdb || activePageContext.tvdb,
            mal: data.ids.mal || activePageContext.mal,
            season: data.season ?? activePageContext.season,
            episode: data.episode ?? activePageContext.episode
        };
        updateContextLine();
        await persistDatabase();
    }

    function applyPageContext(context, onlyEmpty = true, forceKeys = []) {
        if (!context) return;
        const fields = [
            ['imdb', imdbInput, context.imdb],
            ['tvdb', tvdbInput, context.tvdb],
            ['mal', malInput, context.mal],
            ['season', seasonInput, context.season],
            ['episode', episodeInput, context.episode]
        ];
        const nextContext = { ...activePageContext };
        for (const [key, input, value] of fields) {
            const hasValue = value !== null && value !== undefined && value !== '';
            if (!hasValue) continue;
            if (forceKeys.includes(key) || !onlyEmpty || !nextContext[key]) {
                nextContext[key] = value;
            }
            if (input && (forceKeys.includes(key) || !onlyEmpty || !input.value)) {
                input.value = String(value);
            }
        }
        if (context.url) nextContext.url = context.url;
        if (context.origin) nextContext.origin = context.origin;
        if (context.profile) {
            const normalized = normalizeProfile(context.profile);
            if (normalized && (forceKeys.includes('profile') || !currentProfile || !profileInput?.value)) {
                currentProfile = normalized;
                nextContext.profile = normalized;
                if (profileInput) profileInput.value = currentProfile;
            }
        }
        activePageContext = nextContext;
        updateContextLine();
    }

    function getActiveRangeMatch() {
        if (!activeVideo) return null;
        const now = activeVideo.currentTime || 0;
        for (const type of CATEGORY_ORDER) {
            const candidate = getRange(type);
            if (!candidate || !Number.isFinite(candidate.start) || !Number.isFinite(candidate.end)) continue;
            if (now >= Math.max(0, candidate.start - 2) && now <= candidate.end) {
                return [type, candidate];
            }
        }
        return null;
    }

    function refreshProviderCompare() {
        if (!providerCompareLine) return;
        providerCompareLine.textContent = '';
        const rows = [];
        for (const type of CATEGORY_ORDER) {
            const cands = providerCandidates[type] || [];
            if (!cands.length) continue;
            for (const c of cands) {
                const line = document.createElement('div');
                line.style.cssText = 'font-size:10.5px!important;color:#94a3b8!important;display:flex!important;justify-content:space-between!important;gap:6px!important;padding:2px 0!important;';
                const label = document.createElement('span');
                label.textContent = `${TYPES[type]} · ${c.source.split(' · ')[0]}`;
                const val = document.createElement('span');
                val.style.cssText = 'font-family:ui-monospace,monospace!important;color:#cbd5e1!important;';
                const extra = c.confidence ? ` (${Math.round(c.confidence * 100)}%)` : (c.offsetMs ? ` (${c.offsetMs > 0 ? '+' : ''}${Math.round(c.offsetMs / 1000)}s)` : '');
                val.textContent = `${formatTime(c.start)}–${formatTime(c.end)}${extra}`;
                line.appendChild(label);
                line.appendChild(val);
                rows.push(line);
            }
        }
        if (!rows.length) {
            const empty = document.createElement('div');
            empty.textContent = 'Noch kein Quellen-Vergleich geladen.';
            empty.style.cssText = 'font-size:10.5px!important;color:#64748b!important;';
            providerCompareLine.appendChild(empty);
            return;
        }
        for (const r of rows) providerCompareLine.appendChild(r);
    }

    function refreshRangeDisplay() {
        if (!rangeLine || !skipButton) {
            updateSkipButtonVisibility();
            return;
        }
        const selectedType = typeSelect?.value || 'intro';
        const activeMatch = getActiveRangeMatch();
        const manual = getManualRange(selectedType);
        const presentEntries = CATEGORY_ORDER
            .map(t => [t, getRange(t)])
            .filter(([, r]) => r && Number.isFinite(r.start) && Number.isFinite(r.end));

        rangeLine.textContent = '';
        if (presentEntries.length > 0) {
            for (const [type, range] of presentEntries) {
                const palette = TYPE_COLORS[type] || TYPE_COLORS.intro;
                const row = document.createElement('div');
                row.className = 'ss-seg-row';

                const left = document.createElement('div');
                left.className = 'ss-seg-left';

                const tag = document.createElement('span');
                tag.className = 'ss-seg-tag';
                tag.textContent = TYPES[type];
                tag.style.setProperty('background', palette.chipBg, 'important');
                tag.style.setProperty('color', palette.chipText, 'important');

                const time = document.createElement('span');
                time.className = 'ss-seg-time';
                time.textContent = `${formatTime(range.start)}–${formatTime(range.end)}`;

                left.appendChild(tag);
                left.appendChild(time);

                const metaParts = [];
                if (range.source) metaParts.push(range.source.split(' · ')[0]);
                if (range.snappedToZero) metaParts.push('ab 0:00');
                else if (range.confidence) metaParts.push(`${Math.round(range.confidence * 100)}%`);
                if (metaParts.length) {
                    const src = document.createElement('span');
                    src.className = 'ss-seg-src';
                    src.textContent = metaParts.join(' · ');
                    left.appendChild(src);
                }

                const actions = document.createElement('div');
                actions.style.cssText = 'display:flex!important;gap:4px!important;flex-shrink:0!important;';

                if (type === 'intro' && range.start > 0.5) {
                    const zeroBtn = document.createElement('button');
                    zeroBtn.type = 'button';
                    zeroBtn.className = 'ss-seg-btn';
                    zeroBtn.textContent = '0:00';
                    zeroBtn.title = 'Intro-Start dauerhaft auf 0:00 setzen (Vorlauf einschließen)';
                    zeroBtn.style.setProperty('background', '#334155', 'important');
                    zeroBtn.style.setProperty('color', '#f8fafc', 'important');
                    zeroBtn.addEventListener('click', async () => {
                        if (!currentProfile) return;
                        const data = getProfileData(true);
                        const epKey = currentEpisodeKey();
                        const entry = { start: 0, end: Number(range.end.toFixed(2)), source: 'Manuell (ab 0:00)' };
                        if (epKey) {
                            if (!data.episodes[epKey]) data.episodes[epKey] = {};
                            data.episodes[epKey].intro = entry;
                        } else {
                            data.intro = entry;
                        }
                        await persistDatabase();
                        skippedRanges.clear();
                        refreshRangeDisplay();
                        showToast('Intro auf 0:00 erweitert');
                        setStatus('Intro startet jetzt bei 0:00.');
                    });
                    actions.appendChild(zeroBtn);
                }

                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'ss-seg-btn';
                btn.textContent = 'Skip';
                btn.disabled = !activeVideo;
                btn.style.setProperty('background', palette.bg, 'important');
                btn.style.setProperty('color', '#fff', 'important');
                btn.addEventListener('click', () => skipToEnd(type, false));
                actions.appendChild(btn);

                row.appendChild(left);
                row.appendChild(actions);
                rangeLine.appendChild(row);
            }
        } else {
            const empty = document.createElement('div');
            empty.textContent = 'Noch keine Zeitmarken geladen.';
            empty.style.setProperty('color', '#94a3b8', 'important');
            rangeLine.appendChild(empty);
        }

        const primaryType = activeMatch ? activeMatch[0] : (getRange('intro') ? 'intro' : (presentEntries[0]?.[0] || selectedType));
        const primaryRange = getRange(primaryType);
        const primaryPalette = TYPE_COLORS[primaryType] || TYPE_COLORS.intro;
        if (primaryRange && Number.isFinite(primaryRange.start) && Number.isFinite(primaryRange.end)) {
            skipButton.disabled = !activeVideo;
            skipButton.dataset.ssTargetType = primaryType;
            skipButton.style.setProperty('background', primaryPalette.bg, 'important');
            skipButton.textContent = `${TYPES[primaryType]} überspringen (${formatTime(primaryRange.end)})`;
        } else {
            skipButton.disabled = true;
            skipButton.dataset.ssTargetType = 'intro';
            skipButton.style.removeProperty('background');
            skipButton.textContent = 'Intro überspringen';
        }
        if (clearManualButton) clearManualButton.disabled = !manual;
        refreshProviderCompare();
        updateSkipButtonVisibility();
    }

    function requestJson(url, allow404 = false, timeoutMs = REQUEST_TIMEOUT_MS) {
        return new Promise((resolve, reject) => {
            const handleResult = (status, text) => {
                if (allow404 && status === 404) {
                    resolve(null);
                    return;
                }
                if (status < 200 || status >= 300) {
                    reject(new Error(`HTTP ${status}`));
                    return;
                }
                try {
                    resolve(text ? JSON.parse(text) : null);
                } catch (error) {
                    reject(new Error(`Ungültiges JSON: ${error.message}`));
                }
            };

            const gmReq = (typeof GM !== 'undefined' && typeof GM.xmlHttpRequest === 'function')
                ? GM.xmlHttpRequest
                : (typeof GM_xmlhttpRequest === 'function' ? GM_xmlhttpRequest : null);

            if (gmReq) {
                gmReq({
                    method: 'GET',
                    url,
                    timeout: timeoutMs,
                    headers: { Accept: 'application/json' },
                    onload: response => handleResult(response.status, response.responseText),
                    onerror: () => reject(new Error('Netzwerkfehler')),
                    ontimeout: () => reject(new Error('Zeitüberschreitung'))
                });
                return;
            }

            const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
            const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
            fetch(url, { credentials: 'omit', signal: controller?.signal })
                .then(async response => handleResult(response.status, await response.text()))
                .catch(reject)
                .finally(() => { if (timer) clearTimeout(timer); });
        });
    }

    function normalizeSecondsSegment(segment, source) {
        if (!segment || typeof segment !== 'object') return null;
        let start = segment.start_sec !== null && segment.start_sec !== undefined ? Number(segment.start_sec) : NaN;
        let end = segment.end_sec !== null && segment.end_sec !== undefined ? Number(segment.end_sec) : NaN;
        if (!Number.isFinite(start) && segment.start_ms !== null && segment.start_ms !== undefined) start = Number(segment.start_ms) / 1000;
        if (!Number.isFinite(end) && segment.end_ms !== null && segment.end_ms !== undefined) end = Number(segment.end_ms) / 1000;
        if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return null;
        return { start, end, source, confidence: Number(segment.confidence) || null };
    }

    function normalizeMillisecondsSegment(segment, source, durationSec = 0) {
        if (!segment || typeof segment !== 'object') return null;
        const rawStart = segment.start_ms ?? segment.startMs;
        const rawEnd = segment.end_ms ?? segment.endMs;
        const start = rawStart === null || rawStart === undefined ? 0 : Number(rawStart) / 1000;
        const end = rawEnd === null || rawEnd === undefined
            ? (durationSec > 0 ? durationSec : NaN)
            : Number(rawEnd) / 1000;
        if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return null;
        const offsetMs = segment.offset_ms !== undefined && segment.offset_ms !== null ? Number(segment.offset_ms) : null;
        return {
            start,
            end,
            source,
            confidence: Number(segment.confidence) || null,
            offsetMs: Number.isFinite(offsetMs) ? offsetMs : null
        };
    }

    function firstSegment(value) {
        if (Array.isArray(value)) return value.find(Boolean) || null;
        return value || null;
    }

    async function querySkipDB(ids, durationSeconds) {
        if (!isValidImdb(ids.imdb) || !ids.season || !ids.episode) return null;
        const url = new URL('https://api.skipdb.tv/api/segments');
        url.searchParams.set('imdb_id', ids.imdb.toLowerCase());
        url.searchParams.set('season', String(ids.season));
        url.searchParams.set('episode', String(ids.episode));
        if (durationSeconds > 0) url.searchParams.set('duration', String(Math.round(durationSeconds)));
        const data = await requestJson(url.toString(), true);
        if (!data) return emptyRangeMap();
        const segs = (data.segments && typeof data.segments === 'object') ? data.segments : {};
        return {
            cold_open: null,
            recap: normalizeMillisecondsSegment(firstSegment(segs.recap), 'SkipDB · Recap', durationSeconds),
            intro: normalizeMillisecondsSegment(firstSegment(segs.intro), 'SkipDB · Intro', durationSeconds),
            trailer: normalizeMillisecondsSegment(firstSegment(segs.preview), 'SkipDB · Vorschau', durationSeconds),
            outro: normalizeMillisecondsSegment(firstSegment(segs.outro), 'SkipDB · Abspann', durationSeconds),
            post_credits: null
        };
    }

    async function queryIntroDB(ids) {
        if (!isValidImdb(ids.imdb) || !ids.season || !ids.episode) return null;
        const url = new URL('https://api.introdb.app/segments');
        url.searchParams.set('imdb_id', ids.imdb.toLowerCase());
        url.searchParams.set('season', String(ids.season));
        url.searchParams.set('episode', String(ids.episode));
        const data = await requestJson(url.toString(), true);
        if (!data) return emptyRangeMap();
        return {
            cold_open: null,
            recap: normalizeSecondsSegment(firstSegment(data.recap), 'IntroDB · Recap'),
            intro: normalizeSecondsSegment(firstSegment(data.intro), 'IntroDB · Intro'),
            trailer: null,
            outro: normalizeSecondsSegment(firstSegment(data.outro), 'IntroDB · Abspann'),
            post_credits: normalizeSecondsSegment(firstSegment(data.post_credits), 'IntroDB · Post-Credits')
        };
    }

    async function queryTheIntroDB(ids, durationMs) {
        if ((!isValidImdb(ids.imdb) && !isValidTvdb(ids.tvdb)) || !ids.season || !ids.episode) return null;
        const buildUrl = (useTvdb) => {
            const url = new URL('https://api.theintrodb.org/v4/media');
            if (useTvdb) url.searchParams.set('tvdb_id', ids.tvdb);
            else url.searchParams.set('imdb_id', ids.imdb.toLowerCase());
            url.searchParams.set('season', String(ids.season));
            url.searchParams.set('episode', String(ids.episode));
            if (durationMs > 0) url.searchParams.set('duration_ms', String(Math.round(durationMs)));
            url.searchParams.set('mapping', 'default');
            return url.toString();
        };

        const preferTvdb = isValidTvdb(ids.tvdb);
        let data = await requestJson(buildUrl(preferTvdb), true);
        if (!data && preferTvdb && isValidImdb(ids.imdb)) {
            data = await requestJson(buildUrl(false), true);
        }
        if (!data) return emptyRangeMap();
        const durSec = durationMs > 0 ? durationMs / 1000 : 0;
        return {
            cold_open: null,
            recap: normalizeMillisecondsSegment(firstSegment(data.recap), 'TheIntroDB · Recap', durSec),
            intro: normalizeMillisecondsSegment(firstSegment(data.intro), 'TheIntroDB · Intro', durSec),
            trailer: normalizeMillisecondsSegment(firstSegment(data.preview), 'TheIntroDB · Vorschau', durSec),
            outro: normalizeMillisecondsSegment(firstSegment(data.credits), 'TheIntroDB · Abspann', durSec),
            post_credits: null
        };
    }

    async function queryAniSkip(ids, durationSeconds) {
        if (!isValidMal(ids.mal) || !ids.episode) return null;
        const buildUrl = (len) => {
            const url = new URL(`https://api.aniskip.com/v2/skip-times/${encodeURIComponent(ids.mal)}/${encodeURIComponent(ids.episode)}`);
            ['op', 'mixed-op', 'recap', 'ed', 'mixed-ed'].forEach(type => url.searchParams.append('types', type));
            url.searchParams.set('episodeLength', String(len > 0 ? Math.round(len) : 0));
            return url.toString();
        };

        let data = await requestJson(buildUrl(durationSeconds), true);
        if (durationSeconds > 0 && (!data || !Array.isArray(data.results) || data.results.length === 0)) {
            data = await requestJson(buildUrl(0), true);
        }
        if (!data) return emptyRangeMap();

        const results = Array.isArray(data.results) ? data.results : [];
        const pick = (types, label) => {
            const item = results.find(entry => types.includes(entry.skipType));
            const start = Number(item?.interval?.startTime);
            const end = Number(item?.interval?.endTime);
            return Number.isFinite(start) && Number.isFinite(end) && end > start
                ? { start, end, source: `AniSkip · ${label}` }
                : null;
        };
        return {
            cold_open: null,
            recap: pick(['recap'], 'Recap'),
            intro: pick(['op', 'mixed-op'], 'Opening'),
            trailer: null,
            outro: pick(['ed', 'mixed-ed'], 'Ending'),
            post_credits: null
        };
    }

    function pruneCache(cacheObj, ttlMs, maxEntries) {
        const now = Date.now();
        const entries = Object.entries(cacheObj || {})
            .filter(([, val]) => val && Number.isFinite(val.ts) && (now - val.ts < ttlMs))
            .sort((a, b) => b[1].ts - a[1].ts)
            .slice(0, maxEntries);
        return Object.fromEntries(entries);
    }

    async function saveSegCacheEntry(key, ranges) {
        segCache[key] = { ts: Date.now(), ranges };
        segCache = pruneCache(segCache, SEG_CACHE_TTL_MS, 120);
        await storageSet(SEG_CACHE_KEY, segCache);
    }

    async function saveIdCacheEntry(key, foundIds) {
        idCache[key] = { ts: Date.now(), ids: foundIds };
        idCache = pruneCache(idCache, ID_CACHE_TTL_MS, 80);
        await storageSet(ID_CACHE_KEY, idCache);
    }

    async function resolveIdsFromTitle(title, requestedSeason = 1) {
        const cleanTitle = normalizeProfile(title);
        if (!cleanTitle || cleanTitle.length < 2) return null;
        const normQuery = cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const seasonBucket = requestedSeason > 1 ? 'multi' : 's1';
        const cacheKey = `${normQuery}|${seasonBucket}`;
        const cached = idCache[cacheKey];
        if (cached && (Date.now() - cached.ts < ID_CACHE_TTL_MS) && cached.ids) {
            const cIds = cached.ids;
            if (imdbInput && cIds.imdb) imdbInput.value = cIds.imdb;
            if (tvdbInput && cIds.tvdb) tvdbInput.value = cIds.tvdb;
            if (malInput && cIds.mal && requestedSeason <= 1) malInput.value = cIds.mal;
            activePageContext = {
                ...activePageContext,
                imdb: cIds.imdb || activePageContext.imdb,
                tvdb: cIds.tvdb || activePageContext.tvdb,
                mal: (requestedSeason <= 1 && cIds.mal) ? cIds.mal : activePageContext.mal
            };
            return cIds;
        }

        const found = { imdb: '', tvdb: '', mal: '', sources: [] };
        setStatus(`Suche Serien-IDs für „${cleanTitle}“ (S${requestedSeason || 1}) …`);

        const tvmazeTask = (async () => {
            try {
                const url = new URL('https://api.tvmaze.com/search/shows');
                url.searchParams.set('q', cleanTitle);
                const data = await requestJson(url.toString(), true);
                if (!Array.isArray(data) || !data.length) return;

                const candidates = data
                    .map(entry => {
                        const show = entry?.show || {};
                        const ext = show.externals || {};
                        const name = typeof show.name === 'string' ? show.name : '';
                        const normName = name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
                        return {
                            id: Number(show.id) || 0,
                            name,
                            imdb: isValidImdb(ext.imdb) ? String(ext.imdb).toLowerCase() : '',
                            tvdb: isValidTvdb(ext.thetvdb) ? String(ext.thetvdb) : '',
                            exactMatch: normName === normQuery
                        };
                    })
                    .filter(c => c.id > 0 && (c.imdb || c.tvdb));

                if (!candidates.length) return;

                let chosen = candidates[0];
                if (requestedSeason > 1 && candidates.length > 1) {
                    const top = candidates.slice(0, 4);
                    const checks = await Promise.all(top.map(async c => {
                        try {
                            const seasons = await requestJson(`https://api.tvmaze.com/shows/${c.id}/seasons`, true);
                            if (Array.isArray(seasons)) {
                                const maxNum = Math.max(0, ...seasons.map(s => Number(s?.number) || 0));
                                return { c, ok: seasons.length >= requestedSeason || maxNum >= requestedSeason };
                            }
                        } catch (_) { /* ignorieren */ }
                        return { c, ok: false };
                    }));
                    const exact = checks.find(x => x.ok && x.c.exactMatch);
                    const any = checks.find(x => x.ok);
                    if (exact) chosen = exact.c;
                    else if (any) chosen = any.c;
                }

                found.imdb = chosen.imdb;
                found.tvdb = chosen.tvdb;
                if (found.imdb || found.tvdb) found.sources.push('TVmaze');
            } catch (_) { /* optional */ }
        })();

        const jikanTask = (async () => {
            try {
                // AniSkip nutzt absolute Folgennummern; bei Staffel > 1 nicht direkt abfragen.
                if (requestedSeason > 1) return;
                const url = new URL('https://api.jikan.moe/v4/anime');
                url.searchParams.set('q', cleanTitle);
                url.searchParams.set('limit', '1');
                const data = await requestJson(url.toString(), true);
                const first = Array.isArray(data?.data) ? data.data[0] : null;
                if (first?.mal_id && isValidMal(first.mal_id)) {
                    found.mal = String(first.mal_id);
                    found.sources.push('Jikan');
                }
            } catch (_) { /* optional */ }
        })();

        await Promise.all([tvmazeTask, jikanTask]);
        if (found.imdb || found.tvdb || found.mal) {
            if (imdbInput && found.imdb) imdbInput.value = found.imdb;
            if (tvdbInput && found.tvdb) tvdbInput.value = found.tvdb;
            if (malInput && found.mal) malInput.value = found.mal;
            activePageContext = {
                ...activePageContext,
                imdb: found.imdb || activePageContext.imdb,
                tvdb: found.tvdb || activePageContext.tvdb,
                mal: found.mal || activePageContext.mal
            };
            await saveProfileFields();
            if (isPortalHost()) {
                const portalCtx = collectPageContext();
                await storageSet(BRIDGE_KEY, {
                    ...activePageContext,
                    profile: currentProfile,
                    imdb: found.imdb || activePageContext.imdb,
                    tvdb: found.tvdb || activePageContext.tvdb,
                    mal: found.mal || activePageContext.mal,
                    season: portalCtx.season || activePageContext.season || null,
                    episode: portalCtx.episode || activePageContext.episode || null,
                    capturedAt: Date.now()
                });
            }
            await saveIdCacheEntry(cacheKey, found);
            log('IDs automatisch aufgelöst:', cleanTitle, 'S' + requestedSeason, found);
        }
        return found;
    }

    function quickSkipBy(seconds) {
        if (!activeVideo) {
            setStatus('Video startet noch – zuerst Play drücken.', true);
            return;
        }
        try {
            const now = activeVideo.currentTime || 0;
            const dur = Number.isFinite(activeVideo.duration) && activeVideo.duration > 0 ? activeVideo.duration : Infinity;
            const target = Math.min(now + seconds, dur === Infinity ? now + seconds : Math.max(0, dur - 0.5));
            lastSkipAt = Date.now();
            activeVideo.currentTime = target;
            showToast(`+${seconds} Sek. vorgespult`);
            setStatus(`Direkt +${seconds} Sek. gesprungen (jetzt ${formatTime(target)}).`);
        } catch (error) {
            setStatus('Der Player hat das Vorspulen blockiert.', true);
            console.warn(`[${VERSION_LABEL}] Quick-Skip fehlgeschlagen:`, error);
        }
    }

    async function queryAllDatabases(manual = false) {
        if (lookupInProgress) return;
        let ids = readProfileFields();
        const guessedFallback = !ids.season || !ids.episode;
        if (!ids.season) ids.season = 1;
        if (!ids.episode) ids.episode = 1;
        const validEpisode = ids.episode > 0;
        let hasIntroDB = isValidImdb(ids.imdb) && ids.season > 0 && validEpisode;
        let hasTheIntroDB = (isValidImdb(ids.imdb) || isValidTvdb(ids.tvdb)) && ids.season > 0 && validEpisode;
        let hasAniSkip = isValidMal(ids.mal) && validEpisode && ids.season <= 1;

        // Automatische ID-Auflösung über Seriennamen + Staffelprüfung!
        if (!hasIntroDB && !hasTheIntroDB && !hasAniSkip && currentProfile) {
            lookupInProgress = true;
            if (lookupButton) lookupButton.disabled = true;
            await resolveIdsFromTitle(currentProfile, ids.season);
            ids = readProfileFields();
            if (!ids.season) ids.season = 1;
            if (!ids.episode) ids.episode = 1;
            hasIntroDB = isValidImdb(ids.imdb) && ids.season > 0 && ids.episode > 0;
            hasTheIntroDB = (isValidImdb(ids.imdb) || isValidTvdb(ids.tvdb)) && ids.season > 0 && ids.episode > 0;
            hasAniSkip = isValidMal(ids.mal) && ids.episode > 0 && ids.season <= 1;
            lookupInProgress = false;
            if (lookupButton) lookupButton.disabled = false;
        }
        if (guessedFallback && manual) {
            setStatus(`Folge nicht sicher erkannt – prüfe S${ids.season}E${ids.episode}.`);
        }

        if (!hasIntroDB && !hasTheIntroDB && !hasAniSkip) {
            if (manual) {
                setStatus('Keine Serien-ID gefunden. Prüfe den Seriennamen oben oder nutze die +85s/+90s Buttons.', true);
            }
            return;
        }

        const durationSec = Number.isFinite(activeVideo?.duration) && activeVideo.duration > 0 ? activeVideo.duration : 0;
        const durationMs = durationSec * 1000;
        const cacheKey = [ids.imdb.toLowerCase(), ids.tvdb, ids.mal, ids.season, ids.episode].join('|');
        const lookupKey = [profileKey(currentProfile), cacheKey, Math.round(durationSec / 60)].join('|');
        if (!manual && lookupKey === lastLookupKey) return;

        // Sofortiger Cache-Treffer (0 ms, z. B. direkt nach Weiterleitung Portal -> Hoster!)
        const cachedSeg = !manual ? segCache[cacheKey] : null;
        if (cachedSeg && (Date.now() - cachedSeg.ts < SEG_CACHE_TTL_MS) && cachedSeg.ranges) {
            apiRanges = { ...emptyRangeMap(), ...cachedSeg.ranges };
            providerCandidates = cachedSeg.candidates || { cold_open: [], recap: [], intro: [], trailer: [], outro: [], post_credits: [] };
            lastLookupKey = lookupKey;
            skippedRanges.clear();
            refreshRangeDisplay();
            const foundCached = CATEGORY_ORDER.filter(t => getRange(t)).map(t => TYPES[t]);
            if (foundCached.length) {
                setStatus(`${foundCached.join(', ')} sofort aus Cache geladen.`);
                onVideoTimeUpdate();
            }
            return;
        }

        const chooseBestCandidate = (type) => {
            const cands = providerCandidates[type] || [];
            if (!cands.length) return null;
            return [...cands].sort((a, b) => {
                if (type === 'intro' || type === 'recap') {
                    const aZero = a.start <= 0.1 ? 1 : 0;
                    const bZero = b.start <= 0.1 ? 1 : 0;
                    if (aZero !== bZero) return bZero - aZero;
                    if (Math.abs(a.end - b.end) <= 12 && a.start !== b.start) return a.start - b.start;
                }
                return (b.confidence || 0) - (a.confidence || 0);
            })[0];
        };

        lookupInProgress = true;
        if (lookupButton) lookupButton.disabled = true;
        setStatus('Suche in 4 Datenbanken (TheIntroDB, SkipDB, IntroDB, AniSkip) …');
        apiRanges = emptyRangeMap();
        providerCandidates = { cold_open: [], recap: [], intro: [], trailer: [], outro: [], post_credits: [] };
        skippedRanges.clear();
        saveProfileFields();

        const tasks = [];
        if (hasTheIntroDB) tasks.push(['TheIntroDB', queryTheIntroDB(ids, durationMs)]);
        if (hasIntroDB) {
            tasks.push(['SkipDB', querySkipDB(ids, durationSec)]);
            tasks.push(['IntroDB', queryIntroDB(ids)]);
        }
        if (hasAniSkip) tasks.push(['AniSkip', queryAniSkip(ids, durationSec)]);

        // Sofort reagieren, sobald die ERSTE API antwortet, und laufend auf den besten (z. B. 0:00-)Treffer verbessern!
        const results = await Promise.all(tasks.map(async ([name, promise]) => {
            try {
                const data = await promise;
                if (data) {
                    let changed = false;
                    for (const type of CATEGORY_ORDER) {
                        if (data[type]) {
                            providerCandidates[type].push(data[type]);
                            const best = chooseBestCandidate(type);
                            if (best && best !== apiRanges[type]) {
                                apiRanges[type] = best;
                                changed = true;
                            }
                        }
                    }
                    if (changed) {
                        refreshRangeDisplay();
                        onVideoTimeUpdate();
                    }
                }
                return { name, data, error: null };
            } catch (error) {
                return { name, data: null, error };
            }
        }));

        const found = CATEGORY_ORDER.filter(t => apiRanges[t]).map(t => TYPES[t]);
        const responded = results.filter(result => result.data !== null);
        const errors = results.filter(result => result.error).map(result => `${result.name}: ${result.error.message}`);

        if (responded.length > 0) {
            lastLookupKey = lookupKey;
            segCache[cacheKey] = { ts: Date.now(), ranges: apiRanges, candidates: providerCandidates };
            segCache = pruneCache(segCache, SEG_CACHE_TTL_MS, 120);
            await storageSet(SEG_CACHE_KEY, segCache);
        }

        refreshRangeDisplay();
        if (found.length) {
            const sourceInfo = [...new Set(Object.values(apiRanges).filter(Boolean).map(range => range.source.split(' · ')[0]))].join(', ');
            setStatus(`${found.join(', ')} bereit (${sourceInfo}).`);
            log('Datenbankzeiten geladen:', apiRanges, providerCandidates);
            onVideoTimeUpdate();
        } else if (errors.length && !responded.length) {
            setStatus(`Fehler bei Abfrage: ${errors.join(' | ')}`, true);
        } else {
            setStatus('Keine Zeitmarken für diese Folge gefunden.');
        }

        lookupInProgress = false;
        if (lookupButton) lookupButton.disabled = false;
    }

    function skipToEnd(type, automatic = false) {
        if (!activeVideo) return;
        const range = getRange(type);
        if (!range || !Number.isFinite(range.end)) return;
        const dur = Number.isFinite(activeVideo.duration) && activeVideo.duration > 0 ? activeVideo.duration : 0;
        if (dur > 0 && range.end > dur + 10) {
            setStatus('Zeitmarke liegt außerhalb der Videolänge.', true);
            return;
        }
        // Bei automatischem Skip nur springen, wenn das Video wirklich läuft und gepuffert ist –
        // zu frühes Seeking bei pausiertem Video bringt HLS-/Hoster-Player oft zum Neuladen!
        if (automatic) {
            if (activeVideo.paused || activeVideo.seeking || activeVideo.readyState < 2) return;
            try {
                if (activeVideo.seekable && activeVideo.seekable.length === 0) return;
            } catch (_) { /* ignorieren */ }
        }
        const target = Math.max(0, Math.min(range.end + 0.05, dur > 0 ? dur - 0.1 : range.end + 0.05));
        const nowPos = Number(activeVideo.currentTime || 0);
        // Niemals rückwärts springen (z. B. wenn du bereits hinter dem Skip bist!).
        if (nowPos >= target - 0.25) return;

        try {
            const id = `${profileKey(currentProfile)}:${currentEpisodeKey()}:${type}:${range.start}:${range.end}:${range.source || 'local'}`;
            skippedRanges.add(id);
            lastSkipAt = Date.now();
            if (automatic) lastAutoSkipAt = lastSkipAt;
            activeVideo.currentTime = target;
            showToast(`${TYPES[type]} übersprungen`);
            setStatus(`${TYPES[type]} bis ${formatTime(range.end)} übersprungen${automatic ? ' (auto)' : ''}.`);
            updateSkipButtonVisibility();
            log('Übersprungen:', currentProfile, currentEpisodeKey(), type, range);
        } catch (error) {
            setStatus('Der Player hat das Springen blockiert.', true);
            console.warn(`[${VERSION_LABEL}] Seek fehlgeschlagen:`, error);
        }
    }

    function updateSkipButtonVisibility() {
        const floatingMatch = getActiveRangeMatch();
        if (floatingMatch) ensureFloatingSkipButton(floatingMatch[0], floatingMatch[1]);
        else ensureFloatingSkipButton(null, null);

        if (!skipButton) return;
        const targetType = floatingMatch ? floatingMatch[0] : (skipButton.dataset.ssTargetType || 'intro');
        const range = getRange(targetType);
        if (!range || !activeVideo) {
            skipButton.classList.remove('ss-active-range');
            skipButton.disabled = true;
            return;
        }
        const palette = TYPE_COLORS[targetType] || TYPE_COLORS.intro;
        skipButton.disabled = false;
        skipButton.dataset.ssTargetType = targetType;
        skipButton.style.setProperty('background', palette.bg, 'important');
        skipButton.textContent = `${TYPES[targetType]} überspringen (${formatTime(range.end)})`;
        skipButton.classList.toggle('ss-active-range', Boolean(floatingMatch));
    }

    function tryAutoResume() {
        if (!activeVideo) return false;
        const enabled = autoResumeCheckbox ? autoResumeCheckbox.checked : prefAutoResume;
        if (!enabled) return false;
        if (activeVideo.paused || activeVideo.seeking || activeVideo.readyState < 2) return false;
        try {
            if (activeVideo.seekable && activeVideo.seekable.length === 0) return false;
        } catch (_) { /* ignorieren */ }

        const ident = getCurrentHistoryIdentity();
        if (!ident || autoResumedKeys.has(ident.key)) return false;

        const saved = watchHistory[ident.key];
        if (!saved || saved.watched || watchedEpisodes[ident.key]) return false;

        const dur = Number.isFinite(activeVideo.duration) && activeVideo.duration > 0 ? activeVideo.duration : 0;
        const savedPos = Number(saved.positionSec || 0);
        if (savedPos < 15) return false;
        if (dur > 0 && savedPos >= dur - 20) return false;

        const nowPos = Number(activeVideo.currentTime || 0);
        // Nur anspringen, wenn der Player noch am Anfang (oder direkt nach Intro-Start) steht – niemals später stören.
        if (nowPos >= savedPos - 15) {
            autoResumedKeys.add(ident.key);
            return false;
        }
        if (nowPos > 180) return false;

        try {
            const target = dur > 0 ? Math.min(savedPos, Math.max(0, dur - 1)) : savedPos;
            autoResumedKeys.add(ident.key);
            lastSkipAt = Date.now();
            lastAutoSkipAt = lastSkipAt;
            activeVideo.currentTime = target;
            showToast(`Weiter bei ${formatTime(target)}`);
            setStatus(`Automatisch fortgesetzt bei ${formatTime(target)}.`);
            log('Auto-Resume:', ident.key, formatTime(target));
            return true;
        } catch (error) {
            console.warn(`[${VERSION_LABEL}] Auto-Resume fehlgeschlagen:`, error);
            return false;
        }
    }

    function onVideoTimeUpdate() {
        if (!activeVideo) return;
        if (Date.now() - lastSkipAt < 650) return;

        // Erkennt echten Video-Wechsel auf demselben <video>-Element (ignoriert HLS-Qualitäts-/Tokenwechsel!)
        const curDur = Number.isFinite(activeVideo.duration) && activeVideo.duration > 0 ? activeVideo.duration : 0;
        if (activeVideo.currentSrc && activeVideo.currentSrc !== activeVideoSrc) {
            const durChangedSignificantly = lastAttachedDuration > 0 && curDur > 0 && Math.abs(curDur - lastAttachedDuration) > 5;
            const nearStart = (activeVideo.currentTime || 0) < 3;
            activeVideoSrc = activeVideo.currentSrc;
            if (curDur > 0) lastAttachedDuration = curDur;
            if (durChangedSignificantly || (nearStart && lastAttachedDuration === 0)) {
                skippedRanges.clear();
                lastLookupKey = '';
                updateContextLine();
                if (prefAutoLookup) queryAllDatabases(false);
            }
        } else if (curDur > 0 && lastAttachedDuration === 0) {
            lastAttachedDuration = curDur;
        }

        // Zuerst Auto-Resume aus Tampermonkey-Speicher (überlebt Löschen von Browser-Verlauf & Cache!).
        if (tryAutoResume()) {
            updateSkipButtonVisibility();
            return;
        }

        const now = activeVideo.currentTime || 0;
        const autoIntro = autoCheckbox ? autoCheckbox.checked : prefAutoSkip;
        const autoRecap = autoRecapCheckbox ? autoRecapCheckbox.checked : prefAutoRecap;
        const autoPreview = autoPreviewCheckbox ? autoPreviewCheckbox.checked : prefAutoPreview;
        const autoOutro = autoOutroCheckbox ? autoOutroCheckbox.checked : prefAutoOutro;
        const autoPostCredits = autoPostCreditsCheckbox ? autoPostCreditsCheckbox.checked : prefAutoPostCredits;

        for (const type of CATEGORY_ORDER) {
            if ((type === 'intro' || type === 'cold_open') && !autoIntro) continue;
            if (type === 'recap' && !autoRecap) continue;
            if (type === 'trailer' && !autoPreview) continue;
            if (type === 'outro' && !autoOutro) continue;
            if (type === 'post_credits' && !autoPostCredits) continue;
            const range = getRange(type);
            if (!range || !Number.isFinite(range.start) || !Number.isFinite(range.end)) continue;
            if (now >= range.start && now < range.end - 0.35) {
                const id = `${profileKey(currentProfile)}:${currentEpisodeKey()}:${type}:${range.start}:${range.end}:${range.source || 'local'}`;
                if (!skippedRanges.has(id)) {
                    skipToEnd(type, true);
                    break;
                }
            }
        }
        recordWatchProgress(false, false, false);
        updateSkipButtonVisibility();
    }

    function loadProfileIntoPanel() {
        const data = getProfileData(false) || {};
        const ids = data.ids || {};
        const context = activePageContext || {};
        if (imdbInput) imdbInput.value = ids.imdb || context.imdb || '';
        if (tvdbInput) tvdbInput.value = ids.tvdb || context.tvdb || '';
        if (malInput) malInput.value = ids.mal || context.mal || '';
        if (seasonInput) seasonInput.value = context.season || data.season || '';
        if (episodeInput) episodeInput.value = context.episode || data.episode || '';
        updateContextLine();
    }

    function createPanel() {
        if (hasActiveChildPlayer()) {
            hideOwnUiForChildPlayer();
            return;
        }
        if (panel && panel.isConnected) return;
        if (reopenButton) {
            reopenButton.remove();
            reopenButton = null;
        }
        uiActivated = true;
        injectStyles();
        panel = document.createElement('section');
        panel.id = 'ss-autoskip-panel';
        panel.innerHTML = `
            <div class="ss-title"><span>SerienStream AutoSkip 3.9</span><button class="ss-close" type="button" title="Minimieren">×</button></div>
            <div id="ss-autoskip-ctx" class="ss-ctx">Warte auf Video …</div>
            <div id="ss-autoskip-progress-box" class="ss-progress-box"></div>
            <label for="ss-autoskip-profile">Serienname (für automatische Suche)</label>
            <input id="ss-autoskip-profile" type="text" maxlength="100" placeholder="z. B. Breaking Bad oder One Piece">
            <div class="ss-grid">
                <div><label for="ss-autoskip-season">Staffel</label><input id="ss-autoskip-season" type="number" min="1" step="1" placeholder="1"></div>
                <div><label for="ss-autoskip-episode">Folge</label><input id="ss-autoskip-episode" type="number" min="1" step="1" placeholder="1"></div>
            </div>
            <button id="ss-autoskip-lookup" class="ss-db" type="button">In 4 Datenbanken suchen</button>
            <div id="ss-autoskip-range" class="ss-range">Noch keine Zeitmarken geladen.</div>
            <button id="ss-autoskip-skip" class="ss-main-skip" type="button" disabled>Intro überspringen</button>
            <div class="ss-row">
                <button id="ss-autoskip-q30" type="button" title="30 Sekunden vorspulen">+30 s</button>
                <button id="ss-autoskip-q85" type="button" title="Typisches Anime-Opening (85 Sek.)">+85 s</button>
                <button id="ss-autoskip-q90" type="button" title="Typisches Serien-Intro (90 Sek.)">+90 s</button>
            </div>
            <label class="ss-check"><input id="ss-autoskip-auto-lookup" type="checkbox"> Beim Folgenstart automatisch suchen</label>
            <label class="ss-check"><input id="ss-autoskip-snap-zero" type="checkbox"> Frühes Intro (≤ 8 s) ab 0:00 starten</label>
            <label class="ss-check"><input id="ss-autoskip-auto" type="checkbox"> Intro &amp; Vorlauf automatisch überspringen</label>
            <label class="ss-check"><input id="ss-autoskip-auto-recap" type="checkbox"> Rückblick / Recap automatisch überspringen</label>
            <label class="ss-check"><input id="ss-autoskip-auto-preview" type="checkbox"> Vorschau / Preview automatisch überspringen</label>
            <label class="ss-check"><input id="ss-autoskip-auto-outro" type="checkbox"> Abspann / Credits automatisch überspringen</label>
            <label class="ss-check"><input id="ss-autoskip-auto-post" type="checkbox"> Post-Credits-Szene automatisch überspringen</label>
            <label class="ss-check"><input id="ss-autoskip-auto-resume" type="checkbox"> Automatisch an letzter Stelle fortsetzen</label>
            <div id="ss-autoskip-status" class="ss-small">Bereit.</div>
            <details class="ss-section" style="margin-top:8px!important;">
                <summary id="ss-autoskip-history-summary" style="cursor:pointer!important;font-weight:600!important;font-size:11.5px!important;color:#38bdf8!important;">Verlauf &amp; Gesehen (0)</summary>
                <div class="ss-hist-filters">
                    <button type="button" class="ss-hist-filter ss-active" data-ss-filter="all">Alle</button>
                    <button type="button" class="ss-hist-filter" data-ss-filter="partial">Angefangen</button>
                    <button type="button" class="ss-hist-filter" data-ss-filter="watched">Gesehen</button>
                </div>
                <div id="ss-autoskip-history-list" class="ss-hist-list"></div>
                <button id="ss-autoskip-history-clear" class="ss-danger" type="button" style="width:100%!important;margin-top:7px!important;min-height:26px!important;font-size:11px!important;">Verlauf leeren</button>
            </details>
            <details class="ss-section" style="margin-top:8px!important;">
                <summary style="cursor:pointer!important;font-weight:600!important;font-size:11.5px!important;color:#94a3b8!important;">Quellen-Vergleich (4 Datenbanken)</summary>
                <div id="ss-autoskip-compare" style="margin-top:6px!important;"></div>
            </details>
            <details class="ss-section" style="margin-top:8px!important;">
                <summary style="cursor:pointer!important;font-weight:600!important;font-size:11.5px!important;color:#94a3b8!important;">Erweitert: IDs &amp; manuelle Zeiten (optional)</summary>
                <label for="ss-autoskip-imdb">IMDb-ID (wird automatisch gesucht)</label>
                <input id="ss-autoskip-imdb" type="text" maxlength="14" placeholder="tt0903747">
                <div class="ss-grid">
                    <div><label for="ss-autoskip-tvdb">TVDB-ID</label><input id="ss-autoskip-tvdb" type="text" maxlength="10" inputmode="numeric" placeholder="81189"></div>
                    <div><label for="ss-autoskip-mal">MAL-ID (Anime)</label><input id="ss-autoskip-mal" type="text" maxlength="10" inputmode="numeric" placeholder="21"></div>
                </div>
                <label for="ss-autoskip-type">Kategorie manuell festlegen</label>
                <select id="ss-autoskip-type">
                    <option value="cold_open">Vorlauf / Cold Open</option>
                    <option value="recap">Rückblick / Recap</option>
                    <option value="intro">Intro / Opening</option>
                    <option value="trailer">Vorschau / Preview</option>
                    <option value="outro">Abspann / Credits</option>
                    <option value="post_credits">Post-Credits-Szene</option>
                </select>
                <div class="ss-row">
                    <button id="ss-autoskip-start" type="button">Start merken</button>
                    <button id="ss-autoskip-end" type="button">Ende merken</button>
                </div>
                <div class="ss-row">
                    <button id="ss-autoskip-save" class="ss-primary" type="button">Speichern</button>
                    <button id="ss-autoskip-clear" class="ss-danger" type="button" disabled>Manuell löschen</button>
                </div>
            </details>
        `;
        getMountRoot().appendChild(panel);
        applyPanelSide();

        profileInput = panel.querySelector('#ss-autoskip-profile');
        typeSelect = panel.querySelector('#ss-autoskip-type');
        startButton = panel.querySelector('#ss-autoskip-start');
        endButton = panel.querySelector('#ss-autoskip-end');
        saveButton = panel.querySelector('#ss-autoskip-save');
        clearManualButton = panel.querySelector('#ss-autoskip-clear');
        skipButton = panel.querySelector('#ss-autoskip-skip');
        autoCheckbox = panel.querySelector('#ss-autoskip-auto');
        autoRecapCheckbox = panel.querySelector('#ss-autoskip-auto-recap');
        snapZeroCheckbox = panel.querySelector('#ss-autoskip-snap-zero');
        autoPreviewCheckbox = panel.querySelector('#ss-autoskip-auto-preview');
        autoOutroCheckbox = panel.querySelector('#ss-autoskip-auto-outro');
        autoPostCreditsCheckbox = panel.querySelector('#ss-autoskip-auto-post');
        autoResumeCheckbox = panel.querySelector('#ss-autoskip-auto-resume');
        autoLookupCheckbox = panel.querySelector('#ss-autoskip-auto-lookup');
        statusLine = panel.querySelector('#ss-autoskip-status');
        rangeLine = panel.querySelector('#ss-autoskip-range');
        providerCompareLine = panel.querySelector('#ss-autoskip-compare');
        contextLine = panel.querySelector('#ss-autoskip-ctx');
        progressBox = panel.querySelector('#ss-autoskip-progress-box');
        historyListEl = panel.querySelector('#ss-autoskip-history-list');
        historySummaryEl = panel.querySelector('#ss-autoskip-history-summary');
        imdbInput = panel.querySelector('#ss-autoskip-imdb');
        tvdbInput = panel.querySelector('#ss-autoskip-tvdb');
        malInput = panel.querySelector('#ss-autoskip-mal');
        seasonInput = panel.querySelector('#ss-autoskip-season');
        episodeInput = panel.querySelector('#ss-autoskip-episode');
        lookupButton = panel.querySelector('#ss-autoskip-lookup');

        const filterButtons = [...panel.querySelectorAll('.ss-hist-filter')];
        for (const fBtn of filterButtons) {
            fBtn.addEventListener('click', () => {
                historyFilter = fBtn.dataset.ssFilter || 'all';
                for (const other of filterButtons) other.classList.toggle('ss-active', other === fBtn);
                refreshHistoryListUI();
            });
        }
        const clearHistBtn = panel.querySelector('#ss-autoskip-history-clear');
        if (clearHistBtn) clearHistBtn.textContent = 'Verlauf leeren (Gesehen bleibt)';
        clearHistBtn?.addEventListener('click', async () => {
            if (!historyClearArmed) {
                historyClearArmed = true;
                clearHistBtn.textContent = 'Zeiten wirklich löschen?';
                clearTimeout(historyClearTimer);
                historyClearTimer = setTimeout(() => {
                    historyClearArmed = false;
                    if (clearHistBtn) clearHistBtn.textContent = 'Verlauf leeren (Gesehen bleibt)';
                }, 4000);
                return;
            }
            historyClearArmed = false;
            clearTimeout(historyClearTimer);
            watchHistory = {};
            lastHistoryPersistJson = '';
            lastHistorySaveAt = 0;
            await storageSet(HISTORY_KEY, watchHistory);
            clearHistBtn.textContent = 'Verlauf leeren (Gesehen bleibt)';
            refreshCurrentProgressUI();
            refreshHistoryListUI();
            if (isPortalHost()) decoratePortalEpisodeLinks(true);
            showToast('Verlauf geleert – Gesehen-Status bleibt');
        });

        panel.querySelector('#ss-autoskip-q30')?.addEventListener('click', () => quickSkipBy(30));
        panel.querySelector('#ss-autoskip-q85')?.addEventListener('click', () => quickSkipBy(85));
        panel.querySelector('#ss-autoskip-q90')?.addEventListener('click', () => quickSkipBy(90));

        profileInput.value = currentProfile;
        loadProfileIntoPanel();
        autoLookupCheckbox.checked = prefAutoLookup;
        snapZeroCheckbox.checked = prefSnapZero;
        autoCheckbox.checked = prefAutoSkip;
        autoRecapCheckbox.checked = prefAutoRecap;
        autoPreviewCheckbox.checked = prefAutoPreview;
        autoOutroCheckbox.checked = prefAutoOutro;
        autoPostCreditsCheckbox.checked = prefAutoPostCredits;
        autoResumeCheckbox.checked = prefAutoResume;

        refreshCurrentProgressUI();
        refreshHistoryListUI();

        panel.querySelector('.ss-close').addEventListener('click', () => {
            panel.remove();
            panel = null;
            statusLine = null;
            rangeLine = null;
            providerCompareLine = null;
            contextLine = null;
            progressBox = null;
            historyListEl = null;
            historySummaryEl = null;
            skipButton = null;
            ensureToggleButton();
        });

        profileInput.addEventListener('change', async () => {
            const value = normalizeProfile(profileInput.value);
            if (!value) { profileInput.value = currentProfile; return; }
            currentProfile = value;
            pendingStart = null;
            pendingEnd = null;
            apiRanges = emptyRangeMap();
            providerCandidates = { cold_open: [], recap: [], intro: [], trailer: [], outro: [], post_credits: [] };
            skippedRanges.clear();
            lastLookupKey = '';
            loadProfileIntoPanel();
            await persistDatabase();
            refreshRangeDisplay();
            setStatus(`Profil „${currentProfile}“ geladen.`);
        });
        profileInput.addEventListener('keydown', event => { if (event.key === 'Enter') profileInput.blur(); });

        typeSelect.addEventListener('change', () => {
            pendingStart = null;
            pendingEnd = null;
            refreshRangeDisplay();
            setStatus(`${TYPES[typeSelect.value]} ausgewählt.`);
        });

        for (const input of [imdbInput, tvdbInput, malInput, seasonInput, episodeInput]) {
            input.addEventListener('change', async () => {
                lastLookupKey = '';
                await saveProfileFields();
                refreshRangeDisplay();
            });
            input.addEventListener('keydown', event => { if (event.key === 'Enter') input.blur(); });
        }

        startButton.addEventListener('click', () => {
            if (!activeVideo) { setStatus('Noch kein Video erkannt.', true); return; }
            pendingStart = activeVideo.currentTime || 0;
            pendingEnd = null;
            setStatus(`Start bei ${formatTime(pendingStart)} gemerkt.`);
        });
        endButton.addEventListener('click', () => {
            if (!activeVideo) { setStatus('Noch kein Video erkannt.', true); return; }
            pendingEnd = activeVideo.currentTime || 0;
            if (pendingStart === null) setStatus('Bitte zuerst „Start merken“ drücken.', true);
            else if (pendingEnd <= pendingStart) setStatus('Ende muss nach dem Start liegen.', true);
            else setStatus(`Ende bei ${formatTime(pendingEnd)} gemerkt. Jetzt speichern.`);
        });
        saveButton.addEventListener('click', async () => {
            if (!currentProfile) { setStatus('Bitte zuerst einen Seriennamen eintragen.', true); profileInput.focus(); return; }
            if (pendingStart === null || pendingEnd === null || pendingEnd <= pendingStart) {
                setStatus('Bitte gültigen Start und späteres Ende markieren.', true);
                return;
            }
            const type = typeSelect.value;
            const data = getProfileData(true);
            const epKey = currentEpisodeKey();
            const entry = { start: Number(pendingStart.toFixed(2)), end: Number(pendingEnd.toFixed(2)), source: 'Manuell' };
            if (epKey) {
                if (!data.episodes[epKey]) data.episodes[epKey] = {};
                data.episodes[epKey][type] = entry;
            } else {
                data[type] = entry;
            }
            pendingStart = null;
            pendingEnd = null;
            await persistDatabase();
            skippedRanges.clear();
            refreshRangeDisplay();
            setStatus(`${TYPES[type]} gespeichert (${epKey || currentProfile}).`);
            showToast(`${TYPES[type]} gespeichert`);
        });
        clearManualButton.addEventListener('click', async () => {
            const data = getProfileData(false);
            if (!data) return;
            const type = typeSelect.value;
            const epKey = currentEpisodeKey();
            if (epKey && data.episodes?.[epKey]?.[type]) delete data.episodes[epKey][type];
            else if (data[type]) data[type] = null;
            await persistDatabase();
            skippedRanges.clear();
            refreshRangeDisplay();
            setStatus(`Manuellen Wert für ${TYPES[type]} entfernt.`);
        });

        skipButton.addEventListener('click', () => skipToEnd(skipButton.dataset.ssTargetType || 'intro', false));
        snapZeroCheckbox.addEventListener('change', async () => {
            prefSnapZero = snapZeroCheckbox.checked;
            await storageSet(SNAP_ZERO_KEY, prefSnapZero);
            skippedRanges.clear();
            refreshRangeDisplay();
            setStatus(prefSnapZero ? 'Frühes Intro (≤ 8 s) startet ab 0:00.' : 'Originale Startzeiten aktiv.');
            if (prefSnapZero) onVideoTimeUpdate();
        });
        autoCheckbox.addEventListener('change', async () => {
            prefAutoSkip = autoCheckbox.checked;
            await storageSet(AUTO_SKIP_KEY, prefAutoSkip);
            setStatus(prefAutoSkip ? 'Intro & Vorlauf AutoSkip an.' : 'Intro AutoSkip pausiert.');
            if (prefAutoSkip) onVideoTimeUpdate();
        });
        autoRecapCheckbox.addEventListener('change', async () => {
            prefAutoRecap = autoRecapCheckbox.checked;
            await storageSet(AUTO_RECAP_KEY, prefAutoRecap);
            setStatus(prefAutoRecap ? 'Rückblick AutoSkip an.' : 'Rückblick bleibt unverändert.');
            if (prefAutoRecap) onVideoTimeUpdate();
        });
        autoPreviewCheckbox.addEventListener('change', async () => {
            prefAutoPreview = autoPreviewCheckbox.checked;
            await storageSet(AUTO_PREVIEW_KEY, prefAutoPreview);
            setStatus(prefAutoPreview ? 'Vorschau wird automatisch übersprungen.' : 'Vorschau bleibt separat (manueller Button).');
            if (prefAutoPreview) onVideoTimeUpdate();
        });
        autoOutroCheckbox.addEventListener('change', async () => {
            prefAutoOutro = autoOutroCheckbox.checked;
            await storageSet(AUTO_OUTRO_KEY, prefAutoOutro);
            setStatus(prefAutoOutro ? 'Abspann wird automatisch übersprungen.' : 'Abspann bleibt unverändert.');
            if (prefAutoOutro) onVideoTimeUpdate();
        });
        autoPostCreditsCheckbox.addEventListener('change', async () => {
            prefAutoPostCredits = autoPostCreditsCheckbox.checked;
            await storageSet(AUTO_POST_CREDITS_KEY, prefAutoPostCredits);
            setStatus(prefAutoPostCredits ? 'Post-Credits wird automatisch übersprungen.' : 'Post-Credits bleibt unverändert.');
            if (prefAutoPostCredits) onVideoTimeUpdate();
        });
        autoResumeCheckbox.addEventListener('change', async () => {
            prefAutoResume = autoResumeCheckbox.checked;
            await storageSet(AUTO_RESUME_KEY, prefAutoResume);
            setStatus(prefAutoResume ? 'Automatisches Fortsetzen an letzter Stelle an.' : 'Automatisches Fortsetzen aus (nur Weiter-Button).');
        });
        autoLookupCheckbox.addEventListener('change', async () => {
            prefAutoLookup = autoLookupCheckbox.checked;
            await storageSet(AUTO_LOOKUP_KEY, prefAutoLookup);
            setStatus(prefAutoLookup ? 'Automatische Datenbankabfrage an.' : 'Automatische Datenbankabfrage aus.');
        });
        lookupButton.addEventListener('click', () => queryAllDatabases(true));

        refreshRangeDisplay();
        updateContextLine();
    }

    function detachActiveVideo() {
        if (activeVideoCleanup) {
            activeVideoCleanup();
            activeVideoCleanup = null;
        }
        if (activeVideo) delete activeVideo.dataset.ssAutoSkipAttached;
        activeVideo = null;
        activeVideoSrc = '';
    }

    function attachVideo(video) {
        if (!(video instanceof HTMLVideoElement)) return;
        if (activeVideo === video && video.dataset.ssAutoSkipAttached === '1') return;

        detachActiveVideo();
        activeVideo = video;
        activeVideoSrc = video.currentSrc || '';
        lastAttachedDuration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
        video.dataset.ssAutoSkipAttached = '1';
        skippedRanges.clear();

        if (!hasActiveChildPlayer()) ensureToggleButton();

        const onMetadata = () => {
            if (Number.isFinite(video.duration) && video.duration > 0) lastAttachedDuration = video.duration;
            updateContextLine();
            updateSkipButtonVisibility();
            refreshCurrentProgressUI();
            if (prefAutoLookup) queryAllDatabases(false);
        };
        const onEmptied = () => {
            skippedRanges.clear();
            lastLookupKey = '';
            lastAttachedDuration = 0;
            updateContextLine();
        };

        const onPlay = () => {
            updateSkipButtonVisibility();
            markUserActive();
            onVideoTimeUpdate();
        };
        const onReady = () => {
            updateContextLine();
            updateSkipButtonVisibility();
            // Nicht automatisch springen, solange das Video pausiert ist!
            if (!video.paused) onVideoTimeUpdate();
        };

        const onPause = () => {
            markUserActive();
            recordWatchProgress(true, false, false);
        };
        const onEnded = () => {
            markUserActive();
            recordWatchProgress(true, true, false);
        };
        const onSeeked = () => {
            updateSkipButtonVisibility();
            recordWatchProgress(true, false, true);
        };

        video.addEventListener('timeupdate', onVideoTimeUpdate);
        video.addEventListener('loadedmetadata', onMetadata);
        video.addEventListener('loadeddata', onReady);
        video.addEventListener('canplay', onReady);
        video.addEventListener('durationchange', updateContextLine);
        video.addEventListener('emptied', onEmptied);
        video.addEventListener('play', onPlay);
        video.addEventListener('pause', onPause);
        video.addEventListener('ended', onEnded);
        video.addEventListener('seeked', onSeeked);

        activeVideoCleanup = () => {
            video.removeEventListener('timeupdate', onVideoTimeUpdate);
            video.removeEventListener('loadedmetadata', onMetadata);
            video.removeEventListener('loadeddata', onReady);
            video.removeEventListener('canplay', onReady);
            video.removeEventListener('durationchange', updateContextLine);
            video.removeEventListener('emptied', onEmptied);
            video.removeEventListener('play', onPlay);
            video.removeEventListener('pause', onPause);
            video.removeEventListener('ended', onEnded);
            video.removeEventListener('seeked', onSeeked);
        };

        log('Videoelement erkannt:', video);
        notifyParentPlayerActive();
        updateContextLine();
        refreshRangeDisplay();
        setStatus(`Player erkannt (${formatTime(video.duration)}). Profil: ${currentProfile || 'bitte eintragen'}.`);
        if (prefAutoLookup) queryAllDatabases(false);
    }

    function isCaptchaHostOrPath() {
        try {
            const host = String(location.hostname || '');
            const path = String(location.pathname + location.search || '');
            return CAPTCHA_HOSTS.test(host) || CAPTCHA_PATHS.test(path);
        } catch (_) {
            return false;
        }
    }

    function isVisibleChallengeEl(el) {
        if (!el || !el.getBoundingClientRect) return false;
        try {
            if (el.getAttribute && String(el.getAttribute('data-size') || '').toLowerCase() === 'invisible') {
                return false;
            }
            const style = window.getComputedStyle ? window.getComputedStyle(el) : null;
            if (style && (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity || 1) <= 0.05)) {
                return false;
            }
            const rect = el.getBoundingClientRect();
            if (rect.width < 40 || rect.height < 24) return false;
            // Ausgeblendete Ancestor-Container (z. B. geschlossenes Captcha-Modal) ignorieren.
            if (!el.offsetParent && style && style.position !== 'fixed' && style.position !== 'sticky') {
                return false;
            }
            return true;
        } catch (_) {
            return false;
        }
    }

    function hasPlayableOrVisibleVideo() {
        try {
            const videos = findVideos();
            for (const v of videos) {
                if (!v) continue;
                if (v.readyState >= 2 || (Number.isFinite(v.duration) && v.duration > 0)) return true;
                if (!v.getBoundingClientRect) continue;
                const rect = v.getBoundingClientRect();
                if (rect.width >= 160 && rect.height >= 90) {
                    const style = window.getComputedStyle ? window.getComputedStyle(v) : null;
                    if (!style || (style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity || 1) > 0.05)) {
                        return true;
                    }
                }
            }
        } catch (_) { /* ignorieren */ }
        return false;
    }

    function isCaptchaOrChallengePage() {
        try {
            if (isCaptchaHostOrPath()) return true;

            const title = String(document.title || '');
            if (/(just a moment|nur einen moment|checking your browser|verify you are human|sicherheitsüberprüfung|attention required!.*cloudflare|access denied.*cloudflare)/i.test(title)) {
                return true;
            }

            if (document.querySelector(
                '#challenge-form, #challenge-running, #cf-challenge-running, #cf-please-wait, form[action*="__cf_chl"]'
            )) {
                return true;
            }

            // Sobald ein echtes, sichtbares/abspielbares Video existiert, blockieren gelöste/unsichtbare Captcha-Reste nicht mehr.
            if (hasPlayableOrVisibleVideo()) return false;

            const widgetNodes = document.querySelectorAll(
                '.cf-turnstile, .h-captcha, .g-recaptcha, ' +
                'iframe[src*="challenges.cloudflare.com"], iframe[src*="hcaptcha.com"], ' +
                'iframe[src*="google.com/recaptcha"], iframe[src*="recaptcha.net"], ' +
                '[data-sitekey], [data-cf-turnstile], [data-hcaptcha-widget-id]'
            );
            for (const node of widgetNodes) {
                if (isVisibleChallengeEl(node)) return true;
            }
        } catch (_) { /* ignorieren */ }
        return false;
    }

    function clearCaptchaWaitTimer() {
        if (captchaWaitTimer) {
            clearTimeout(captchaWaitTimer);
            captchaWaitTimer = null;
        }
    }

    function wakeInitIfReady() {
        if (initStarted || initRunning) return;
        if (!isAllowedStreamingContext()) return;
        if (isCaptchaHostOrPath()) return;
        if (isCaptchaOrChallengePage()) return;
        const canActivateNow = isPortalHost() || isKnownHosterHost() || hasStreamingReferrer() || findVideos().length > 0;
        if (!canActivateNow) return;
        clearCaptchaWaitTimer();
        log('Captcha/Overlay beendet – starte AutoSkip automatisch ohne Neuladen.');
        init();
    }

    function bindCaptchaWakeListeners() {
        if (captchaWakeListenersBound) return;
        captchaWakeListenersBound = true;
        const onWakeEvent = () => {
            if (initStarted || initRunning) return;
            window.setTimeout(wakeInitIfReady, 120);
        };
        window.addEventListener('pageshow', onWakeEvent);
        window.addEventListener('popstate', onWakeEvent);
        window.addEventListener('hashchange', onWakeEvent);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') onWakeEvent();
        });
    }

    function scheduleWakeAfterCaptcha(isCaptchaNow) {
        if (initStarted || initRunning || isCaptchaHostOrPath() || !isAllowedStreamingContext()) return;
        bindCaptchaWakeListeners();

        // Auf unbekannten kleinen Werbe-/Tracking-iFrames nicht dauerhaft pollen.
        const isCandidateFrame = isPortalHost() || isKnownHosterHost() || hasStreamingReferrer();
        if (!isCandidateFrame) return;

        if (!isCaptchaNow) {
            nonHostRetryCount += 1;
            if (nonHostRetryCount > 40) return; // max. ~60s auf fremden Mirrors ohne Video
        }

        if (captchaWaitTimer) return;
        const delayMs = isCaptchaNow ? 1000 : 1500;
        // Strikt read-only: keine DOM-Mutationen, keine UI, keine API-Calls solange ein Captcha aktiv ist!
        captchaWaitTimer = window.setTimeout(() => {
            captchaWaitTimer = null;
            if (initStarted || initRunning || isCaptchaHostOrPath() || !isAllowedStreamingContext()) return;
            if (isCaptchaOrChallengePage()) {
                scheduleWakeAfterCaptcha(true);
                return;
            }
            const canActivateNow = isPortalHost() || isKnownHosterHost() || hasStreamingReferrer() || findVideos().length > 0;
            if (canActivateNow) {
                log('Captcha beendet – aktiviere AutoSkip automatisch ohne Neuladen.');
                init();
            } else {
                scheduleWakeAfterCaptcha(false);
            }
        }, delayMs);
    }

    function hideAllUi() {
        if (panel) {
            panel.remove();
            panel = null;
            progressBox = null;
            historyListEl = null;
            historySummaryEl = null;
        }
        if (reopenButton) {
            reopenButton.remove();
            reopenButton = null;
        }
        if (floatingSkipButton) {
            floatingSkipButton.remove();
            floatingSkipButton = null;
        }
        document.getElementById('ss-autoskip-toast')?.remove();
    }

    function findVideos(root = document) {
        const found = [];
        try {
            found.push(...root.querySelectorAll('video'));
            // Nur gezielt bekannte Video-Player-Wrapper auf Shadow-DOM prüfen (keine Captcha-Shadow-DOMs!).
            const playerCandidates = root.querySelectorAll(
                'video-js, jw-player, plyr, [class*="player"], [id*="player"], [class*="video"], [id*="video"]'
            );
            for (const element of playerCandidates) {
                if (element.shadowRoot) found.push(...element.shadowRoot.querySelectorAll('video'));
            }
        } catch (_) { /* geschlossene Shadow-DOMs ignorieren */ }
        return found;
    }

    function scanForVideo() {
        if (!isAllowedStreamingContext()) {
            hideAllUi();
            return;
        }
        if (isCaptchaOrChallengePage()) {
            wasCaptchaBlocked = true;
            hideAllUi();
            return;
        }
        const videos = findVideos();
        if (!videos.length) return;
        const best = videos.sort((a, b) => {
            const score = video => (video.videoWidth || 0) * (video.videoHeight || 0)
                + (Number.isFinite(video.duration) && video.duration > 0 ? 100000 : 0)
                + (video.paused ? 0 : 50000);
            return score(b) - score(a);
        })[0];
        if (isPortalHost() || isKnownHosterHost() || hasStreamingReferrer() || (bridgeSeenFresh && isEmbedPlayerPath())) {
            ensureToggleButton();
            attachVideo(best);
        }
    }

    function showPortalHint() {
        if (!isPortalHost() || isCaptchaOrChallengePage()) return;
        ensureToggleButton();
    }

    async function syncFromPortalBridge() {
        if (isPortalHost() || !isAllowedStreamingContext() || isCaptchaOrChallengePage()) return;
        const bridge = await readPortalContext();
        if (!bridge) return;
        const fingerprint = [bridge.profile, bridge.imdb, bridge.tvdb, bridge.mal, bridge.season, bridge.episode, bridge.url].join('|');
        if (fingerprint === lastBridgeFingerprint) return;
        lastBridgeFingerprint = fingerprint;

        const nextProfile = normalizeProfile(bridge.profile || currentProfile);
        const profileChanged = Boolean(nextProfile && profileKey(nextProfile) !== profileKey(currentProfile));
        const episodeChanged = bridge.season !== lastSyncedSeason || bridge.episode !== lastSyncedEpisode;

        if (profileChanged) {
            currentProfile = nextProfile;
            if (profileInput) profileInput.value = currentProfile;
            if (imdbInput) imdbInput.value = '';
            if (tvdbInput) tvdbInput.value = '';
            if (malInput) malInput.value = '';
            if (seasonInput) seasonInput.value = '';
            if (episodeInput) episodeInput.value = '';
            activePageContext = {
                ...activePageContext,
                profile: currentProfile,
                imdb: bridge.imdb || '',
                tvdb: bridge.tvdb || '',
                mal: bridge.mal || '',
                season: bridge.season || null,
                episode: bridge.episode || null
            };
            loadProfileIntoPanel();
        }
        if (profileChanged || episodeChanged) {
            apiRanges = emptyRangeMap();
            providerCandidates = { cold_open: [], recap: [], intro: [], trailer: [], outro: [], post_credits: [] };
            skippedRanges.clear();
            lastLookupKey = '';
        }

        lastSyncedSeason = bridge.season || lastSyncedSeason;
        lastSyncedEpisode = bridge.episode || lastSyncedEpisode;

        applyPageContext(bridge, !profileChanged, profileChanged ? ['profile', 'imdb', 'tvdb', 'mal', 'season', 'episode'] : ['season', 'episode']);
        if (profileInput && !profileInput.value && currentProfile) profileInput.value = currentProfile;
        await saveProfileFields();
        refreshRangeDisplay();
        if (prefAutoLookup) queryAllDatabases(false);
    }

    async function init() {
        if (initStarted || initRunning) return;

        // Auf reinen Captcha-Domains/Pfaden sofort hart abbrechen (0 DOM-Eingriffe, 0 Timer).
        if (isCaptchaHostOrPath()) {
            hideAllUi();
            return;
        }

        const portal = isPortalHost();
        const knownHoster = isKnownHosterHost();
        const streamingRef = hasStreamingReferrer();
        const embedPath = isEmbedPlayerPath();
        const refHost = getReferrerHost();

        // Auf Google/YouTube/etc. (und iFrames darin) sofort ohne Storage/Timer abbrechen.
        if (!portal && (isNonStreamingHost() || (refHost && isNonStreamingHost(refHost)))) {
            hideAllUi();
            return;
        }

        // Bei rotierenden Embed-Spiegeldomains ohne Referrer zuerst die SerienStream-Bridge prüfen.
        let initialBridge = null;
        if (!portal && !knownHoster && !streamingRef && embedPath) {
            initialBridge = await readPortalContext();
            bridgeSeenFresh = Boolean(initialBridge);
        }

        if (!isAllowedStreamingContext(Boolean(initialBridge))) {
            hideAllUi();
            return;
        }

        // Solange ein sichtbares Captcha aktiv ist: 0 DOM-Eingriffe, aber passiv auf Abschluss warten (kein Reload nötig!).
        if (isCaptchaOrChallengePage()) {
            hideAllUi();
            scheduleWakeAfterCaptcha(true);
            return;
        }

        const hasVideoNow = findVideos().length > 0;
        const canActivateHere = portal || knownHoster || streamingRef || Boolean(initialBridge) || hasVideoNow;
        if (!canActivateHere) {
            scheduleWakeAfterCaptcha(false);
            return;
        }

        clearCaptchaWaitTimer();
        initRunning = true;

        try {
            const bridge = portal ? null : (initialBridge || await readPortalContext());
            bridgeSeenFresh = Boolean(bridge);

            const [stored, storedHistory, storedWatched, storedSegCache, storedIdCache, pAutoLookup, pAutoSkip, pAutoRecap, pSnapZero, pAutoPreview, pAutoOutro, pAutoPost, pAutoResume, savedPos] = await Promise.all([
                storageGet(DB_KEY, {}),
                storageGet(HISTORY_KEY, {}),
                storageGet(WATCHED_KEY, {}),
                storageGet(SEG_CACHE_KEY, {}),
                storageGet(ID_CACHE_KEY, {}),
                storageGet(AUTO_LOOKUP_KEY, true),
                storageGet(AUTO_SKIP_KEY, true),
                storageGet(AUTO_RECAP_KEY, true),
                storageGet(SNAP_ZERO_KEY, true),
                storageGet(AUTO_PREVIEW_KEY, false),
                storageGet(AUTO_OUTRO_KEY, false),
                storageGet(AUTO_POST_CREDITS_KEY, false),
                storageGet(AUTO_RESUME_KEY, true),
                storageGet(BTN_POS_KEY, null)
            ]);
            if (stored && typeof stored === 'object') database = stored;
            if (storedHistory && typeof storedHistory === 'object') {
                watchHistory = pruneHistoryMap(storedHistory);
                lastHistoryPersistJson = JSON.stringify(watchHistory);
            }
            if (storedWatched && typeof storedWatched === 'object') {
                watchedEpisodes = { ...storedWatched };
            }
            // Migration aus v3.9.0/v3.9.1: bereits gesehene Folgen dauerhaft in watchedEpisodes übernehmen.
            let migratedWatched = false;
            for (const [k, entry] of Object.entries(watchHistory)) {
                if (entry?.watched && entry.profile && !watchedEpisodes[k]) {
                    watchedEpisodes[k] = {
                        key: k,
                        profile: entry.profile,
                        profileKey: entry.profileKey || profileKey(entry.profile),
                        season: entry.season || null,
                        episode: entry.episode || null,
                        url: entry.url || '',
                        watchedAt: entry.updatedAt || Date.now()
                    };
                    migratedWatched = true;
                }
            }
            lastWatchedPersistJson = JSON.stringify(watchedEpisodes);
            if (migratedWatched) {
                await storageSet(WATCHED_KEY, watchedEpisodes);
            }
            if (storedSegCache && typeof storedSegCache === 'object') segCache = pruneCache(storedSegCache, SEG_CACHE_TTL_MS, 120);
            if (storedIdCache && typeof storedIdCache === 'object') idCache = pruneCache(storedIdCache, ID_CACHE_TTL_MS, 80);
            prefAutoLookup = Boolean(pAutoLookup);
            prefAutoSkip = Boolean(pAutoSkip);
            prefAutoRecap = Boolean(pAutoRecap);
            prefSnapZero = Boolean(pSnapZero);
            prefAutoPreview = Boolean(pAutoPreview);
            prefAutoOutro = Boolean(pAutoOutro);
            prefAutoPostCredits = Boolean(pAutoPost);
            prefAutoResume = Boolean(pAutoResume);
            if (savedPos && Number.isFinite(savedPos.left) && Number.isFinite(savedPos.top)) {
                customBtnPos = savedPos;
            }

            const localContext = collectPageContext();
            activePageContext = localContext;

            setupCrossFrameDeduplication();

            document.addEventListener('fullscreenchange', mountIntoFullscreenTarget);
            document.addEventListener('webkitfullscreenchange', mountIntoFullscreenTarget);
            document.addEventListener('pointermove', markUserActive, { passive: true });
            document.addEventListener('touchstart', markUserActive, { passive: true });
            window.addEventListener('pagehide', () => { recordWatchProgress(true, false); });
            window.addEventListener('resize', () => {
                if (reopenButton) applyButtonPosition(reopenButton);
                if (panel) applyPanelSide();
            }, { passive: true });

            if (portal) {
                currentProfile = normalizeProfile(localContext.profile || database._lastProfile || '');
                await publishPortalContext();
                decoratePortalEpisodeLinks(true);
                detectPortalHosterIframes();
                if (!hasActiveChildPlayer()) ensureToggleButton();
                if (prefAutoLookup && currentProfile) {
                    queryAllDatabases(false);
                }
            } else {
                const freshBridge = bridge || await readPortalContext();
                bridgeSeenFresh = Boolean(freshBridge);
                if (freshBridge) {
                    // Portal-Bridge (serienstream.to / s.to) hat auf Hostern IMMER Vorrang vor ungenauen Hoster-Titeln!
                    activePageContext = {
                        ...localContext,
                        profile: freshBridge.profile || localContext.profile || '',
                        imdb: freshBridge.imdb || localContext.imdb || '',
                        tvdb: freshBridge.tvdb || localContext.tvdb || '',
                        mal: freshBridge.mal || localContext.mal || '',
                        season: freshBridge.season || localContext.season || null,
                        episode: freshBridge.episode || localContext.episode || null,
                        url: freshBridge.url || localContext.url,
                        origin: freshBridge.origin || localContext.origin,
                        capturedAt: freshBridge.capturedAt
                    };
                    currentProfile = normalizeProfile(activePageContext.profile || database._lastProfile || '');
                    lastSyncedSeason = freshBridge.season || null;
                    lastSyncedEpisode = freshBridge.episode || null;
                    lastBridgeFingerprint = [freshBridge.profile, freshBridge.imdb, freshBridge.tvdb, freshBridge.mal, freshBridge.season, freshBridge.episode, freshBridge.url].join('|');
                } else {
                    currentProfile = normalizeProfile(localContext.profile || database._lastProfile || '');
                }
                if (knownHoster || streamingRef || (bridgeSeenFresh && embedPath)) {
                    notifyParentPlayerActive();
                    if (!hasActiveChildPlayer()) ensureToggleButton();
                }
                if (prefAutoLookup && (knownHoster || streamingRef || bridgeSeenFresh) && (currentProfile || activePageContext.imdb || activePageContext.tvdb || activePageContext.mal)) {
                    queryAllDatabases(false);
                }
            }

            scanForVideo();

            const resumeAfterCaptcha = () => {
                if (!wasCaptchaBlocked) return;
                wasCaptchaBlocked = false;
                log('Captcha gelöst – aktiviere AutoSkip ohne Neuladen.');
                if (portal) {
                    publishPortalContext();
                    decoratePortalEpisodeLinks(true);
                    detectPortalHosterIframes();
                } else {
                    lastBridgeFingerprint = '';
                    syncFromPortalBridge();
                    notifyParentPlayerActive();
                }
                scanForVideo();
                if (!hasActiveChildPlayer()) ensureToggleButton();
                if (prefAutoLookup && (currentProfile || activePageContext.imdb || activePageContext.tvdb || activePageContext.mal)) {
                    queryAllDatabases(false);
                }
            };

            const debouncedObserve = debounce(() => {
                if (isCaptchaOrChallengePage()) {
                    wasCaptchaBlocked = true;
                    hideAllUi();
                    return;
                }
                resumeAfterCaptcha();
                scanForVideo();
                if (portal) {
                    publishPortalContext();
                    detectPortalHosterIframes();
                }
                if (hasActiveChildPlayer()) hideOwnUiForChildPlayer();
                else if (uiActivated) ensureToggleButton();
            }, 180);

            const observer = new MutationObserver(debouncedObserve);
            observer.observe(document.documentElement, { childList: true, subtree: true });

            window.setInterval(() => {
                if (isCaptchaOrChallengePage()) {
                    wasCaptchaBlocked = true;
                    hideAllUi();
                    return;
                }
                resumeAfterCaptcha();
                scanForVideo();
                if (portal) {
                    publishPortalContext();
                    decoratePortalEpisodeLinks(false);
                    detectPortalHosterIframes();
                } else {
                    syncFromPortalBridge();
                    notifyParentPlayerActive();
                }
                if (hasActiveChildPlayer()) hideOwnUiForChildPlayer();
                else if (portal || knownHoster || uiActivated) ensureToggleButton();
            }, 700);

            initStarted = true;
        } finally {
            initRunning = false;
        }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
})();
