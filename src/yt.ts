import { Innertube, ClientType } from 'youtubei.js/cf-worker';

let ytMusicPromise: Promise<Innertube> | null = null;
let ytVisionOsPromise: Promise<Innertube> | null = null;
let ytIosPromise: Promise<Innertube> | null = null;
let ytAndroidVrPromise: Promise<Innertube> | null = null;
let ytAndroidPromise: Promise<Innertube> | null = null;
let ytTvPromise: Promise<Innertube> | null = null;
let activeCookieKey = '';

function resolveCookie(cookie?: string): string {
  if (cookie && cookie.trim()) return cookie.trim();
  const proc = (globalThis as any).process;
  if (proc?.env?.YT_COOKIE?.trim()) {
    return String(proc.env.YT_COOKIE).trim();
  }
  return '';
}

function resetIfCookieChanged(nextCookie: string): void {
  if (nextCookie !== activeCookieKey) {
    activeCookieKey = nextCookie;
    ytMusicPromise = null;
    ytVisionOsPromise = null;
    ytIosPromise = null;
    ytAndroidVrPromise = null;
    ytAndroidPromise = null;
    ytTvPromise = null;
  }
}

function createClient(clientType?: ClientType, cookie?: string): Promise<Innertube> {
  const effectiveCookie = resolveCookie(cookie);
  resetIfCookieChanged(effectiveCookie);
  return Innertube.create({
    ...(clientType ? { client_type: clientType } : {}),
    ...(effectiveCookie ? { cookie: effectiveCookie } : {}),
    cache: undefined,
  });
}

export function getYtMusic(cookie?: string): Promise<Innertube> {
  resetIfCookieChanged(resolveCookie(cookie));
  if (!ytMusicPromise) {
    ytMusicPromise = createClient(undefined, cookie).catch(err => {
      ytMusicPromise = null;
      throw err;
    });
  }
  return ytMusicPromise;
}

export function getYtVisionOs(cookie?: string): Promise<Innertube> {
  resetIfCookieChanged(resolveCookie(cookie));
  if (!ytVisionOsPromise) {
    ytVisionOsPromise = createClient(ClientType.VISIONOS, cookie).catch(err => {
      ytVisionOsPromise = null;
      throw err;
    });
  }
  return ytVisionOsPromise;
}

export function getYtIos(cookie?: string): Promise<Innertube> {
  resetIfCookieChanged(resolveCookie(cookie));
  if (!ytIosPromise) {
    ytIosPromise = createClient(ClientType.IOS, cookie).catch(err => {
      ytIosPromise = null;
      throw err;
    });
  }
  return ytIosPromise;
}

export function getYtAndroidVr(cookie?: string): Promise<Innertube> {
  resetIfCookieChanged(resolveCookie(cookie));
  if (!ytAndroidVrPromise) {
    ytAndroidVrPromise = createClient(ClientType.ANDROID_VR, cookie).catch(err => {
      ytAndroidVrPromise = null;
      throw err;
    });
  }
  return ytAndroidVrPromise;
}

export function getYtAndroid(cookie?: string): Promise<Innertube> {
  resetIfCookieChanged(resolveCookie(cookie));
  if (!ytAndroidPromise) {
    ytAndroidPromise = createClient(ClientType.ANDROID, cookie).catch(err => {
      ytAndroidPromise = null;
      throw err;
    });
  }
  return ytAndroidPromise;
}

export function getYtTv(cookie?: string): Promise<Innertube> {
  resetIfCookieChanged(resolveCookie(cookie));
  if (!ytTvPromise) {
    ytTvPromise = createClient(ClientType.TV, cookie).catch(err => {
      ytTvPromise = null;
      throw err;
    });
  }
  return ytTvPromise;
}

export function getClientUserAgent(yt: Innertube): string {
  return yt.session?.context?.client?.userAgent || '';
}
