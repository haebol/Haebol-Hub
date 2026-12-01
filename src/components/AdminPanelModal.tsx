import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, FileText, Lock, Moon, Play, RefreshCw, X } from 'lucide-react';
import { BrandPosterView } from './BrandPosterView';
import { SiteRegistryTab } from './SiteRegistryTab';
import { YouTubeStudioModal } from './YouTubeStudioModal';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AdminWorkspaceTab = 'poster' | 'registry' | 'youtube';

interface AdminAuthStatusResponse {
  configured: boolean;
  envManaged: boolean;
  cfManagedNotice: boolean;
  authenticated: boolean;
}

const LEGACY_ADMIN_STORAGE_KEYS = [
  'haebol_admin_passcode_v1',
  'haebol_admin_unlocked_v1',
];

export function AdminPanelModal({ isOpen, onClose }: AdminPanelModalProps) {
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const adminTokenRef = useRef<string | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminWorkspaceTab>('poster');
  const [inputCode, setInputCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [cfManagedNotice, setCfManagedNotice] = useState(false);

  const updateAdminToken = useCallback((token: string | null) => {
    adminTokenRef.current = token;
    setAdminToken(token);
  }, []);

  // Sweep legacy localStorage admin keys so no stale client-side auth flags remain.
  useEffect(() => {
    try {
      LEGACY_ADMIN_STORAGE_KEYS.forEach((key) => {
        window.localStorage.removeItem(key);
      });
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const checkAuthStatus = useCallback(
    async (tokenOverride?: string | null) => {
      const tokenToSend =
        tokenOverride !== undefined ? tokenOverride : adminTokenRef.current;
      setIsCheckingStatus(true);
      setErrorMsg('');
      try {
        const headers: Record<string, string> = {};
        if (tokenToSend) {
          headers.Authorization = `Bearer ${tokenToSend}`;
        }
        const response = await fetch('/api/admin/auth/status', {
          method: 'GET',
          headers,
        });
        if (!response.ok) {
          setErrorMsg('인증 상태를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.');
          return;
        }
        const data = (await response.json()) as AdminAuthStatusResponse;
        setCfManagedNotice(Boolean(data.cfManagedNotice));
        if (data.authenticated && data.configured) {
          setIsUnlocked(true);
        } else {
          setIsUnlocked(false);
          if (tokenToSend) {
            updateAdminToken(null);
          }
        }
      } catch {
        setErrorMsg('인증 서버와 통신하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      } finally {
        setIsCheckingStatus(false);
      }
    },
    [updateAdminToken]
  );

  useEffect(() => {
    if (!isOpen) return;
    setInputCode('');
    void checkAuthStatus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, checkAuthStatus]);

  const handleUnlock = async (event: FormEvent) => {
    event.preventDefault();
    const candidate = inputCode.trim();
    if (!candidate) {
      setErrorMsg('비밀번호를 입력해 주세요.');
      return;
    }

    setIsVerifying(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: candidate }),
      });

      const data = (await response.json().catch(() => null)) as {
        token?: string;
        error?: string;
        code?: string;
      } | null;

      if (response.ok && typeof data?.token === 'string' && data.token.length > 0) {
        updateAdminToken(data.token);
        setCfManagedNotice(false);
        setIsUnlocked(true);
        setInputCode('');
        setErrorMsg('');
        return;
      }

      if (data?.code === 'CF_ENV_MISSING') {
        setCfManagedNotice(true);
        setErrorMsg('');
        return;
      }

      setErrorMsg(
        data?.error || '비밀번호가 일치하지 않습니다.'
      );
    } catch {
      setErrorMsg('인증 서버와 통신하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLock = async () => {
    const token = adminTokenRef.current;
    updateAdminToken(null);
    setIsUnlocked(false);
    setInputCode('');
    setErrorMsg('');
    try {
      await fetch('/api/admin/auth/logout', {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
    } catch {
      // Stateless logout; client memory is already cleared
    }
  };

  const navItems: { id: AdminWorkspaceTab; label: string; icon: typeof Moon }[] = [
    { id: 'poster', label: '브랜드 소개', icon: Moon },
    { id: 'registry', label: '웹 기록 · 최종 명세', icon: FileText },
    { id: 'youtube', label: '유튜브 스튜디오', icon: Play },
  ];

  return (
    <AnimatePresence>
      {isOpen && !isUnlocked && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="HAEBOL 관리자 인증"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[3px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[400px] overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-[0_24px_64px_-20px_rgba(15,23,42,0.28)]"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span className="text-[14px] font-bold tracking-[-0.01em] text-slate-900">
                  HAEBOL 관리자
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="관리자 창 닫기"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {isCheckingStatus ? (
              <div className="flex items-center justify-center px-5 py-8 text-[13px] font-medium text-slate-500">
                인증 상태를 확인하는 중...
              </div>
            ) : cfManagedNotice ? (
              <div className="flex flex-col gap-3.5 p-5">
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-[13px] leading-relaxed text-amber-950">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">
                      Cloudflare 설정 → 변수 및 비밀에 ADMIN_PASSCODE를 추가해 주세요.
                    </p>
                    <p className="mt-1 text-[12px] text-amber-800/90">
                      환경 변수를 저장하고 배포한 뒤 다시 확인을 눌러 로그인할 수 있습니다.
                    </p>
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-[12.5px] font-medium text-rose-600">{errorMsg}</p>
                )}

                <button
                  type="button"
                  onClick={() => void checkAuthStatus(null)}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 text-[13.5px] font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>다시 확인</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleUnlock} className="flex flex-col gap-3.5 p-5">
                <div>
                  <label
                    htmlFor="haebol-admin-password"
                    className="block text-[13px] font-medium text-slate-600"
                  >
                    관리자 비밀번호를 입력해 주세요
                  </label>
                  <input
                    id="haebol-admin-password"
                    type="password"
                    autoFocus
                    autoComplete="current-password"
                    disabled={isVerifying}
                    value={inputCode}
                    onChange={(e) => {
                      setInputCode(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="비밀번호 입력"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[14px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                </div>

                {errorMsg && (
                  <p className="text-[12.5px] font-medium text-rose-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={isVerifying}
                  className="h-10 w-full rounded-xl bg-slate-900 text-[13.5px] font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {isVerifying ? '확인 중...' : '열기'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}

      {isOpen && isUnlocked && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="HAEBOL 관리자 전체화면 워크스페이스"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex h-[100dvh] w-screen flex-col bg-[#F5F7FA]"
        >
          {/* Full-screen admin top navigation bar (completely hidden from visitors) */}
          <header className="shrink-0 border-b border-slate-200/90 bg-white">
            <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
              {/* Brand badge + Tab Bar */}
              <div className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto">
                <span className="font-display hidden shrink-0 items-center gap-1.5 text-[14px] font-extrabold tracking-[0.04em] text-slate-900 md:inline-flex">
                  HAEBOL
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-sans text-[11px] font-semibold tracking-normal text-slate-500">
                    ADMIN
                  </span>
                </span>

                <nav
                  role="tablist"
                  aria-label="관리자 메뉴"
                  className="inline-flex min-w-max items-center gap-1 rounded-xl bg-slate-100/90 p-1"
                >
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(item.id)}
                        className={[
                          'inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer sm:px-3.5 sm:text-[13px]',
                          active
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800',
                        ].join(' ')}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Lock & Close actions */}
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleLock}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[12px] font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800 whitespace-nowrap cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">잠금</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="허브로 돌아가기"
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-slate-900 px-3 text-[12px] font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>허브 보기</span>
                </button>
              </div>
            </div>
          </header>

          {/* Full-screen content viewport */}
          {activeTab === 'youtube' ? (
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
              <YouTubeStudioModal isOpen={true} embedded onClose={onClose} />
            </div>
          ) : (
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-6 sm:py-6">
              {activeTab === 'poster' && <BrandPosterView />}
              {activeTab === 'registry' && <SiteRegistryTab />}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
