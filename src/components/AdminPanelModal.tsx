import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FileText,
  KeyRound,
  Lock,
  Moon,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { BrandPosterView } from './BrandPosterView';
import { SiteRegistryTab } from './SiteRegistryTab';
import { YouTubeStudioModal } from './YouTubeStudioModal';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AdminWorkspaceTab = 'poster' | 'registry' | 'youtube' | 'security';

const PASSCODE_STORAGE_KEY = 'haebol_admin_passcode_v1';
const ADMIN_UNLOCKED_STORAGE_KEY = 'haebol_admin_unlocked_v1';
const DEFAULT_PASSCODE = 'haebol';

function getStoredUnlockState(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(ADMIN_UNLOCKED_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function getStoredPasscode(): string {
  if (typeof window === 'undefined') return DEFAULT_PASSCODE;
  try {
    return window.localStorage.getItem(PASSCODE_STORAGE_KEY) || DEFAULT_PASSCODE;
  } catch {
    return DEFAULT_PASSCODE;
  }
}

export function AdminPanelModal({ isOpen, onClose }: AdminPanelModalProps) {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => getStoredUnlockState());
  const [activeTab, setActiveTab] = useState<AdminWorkspaceTab>('poster');
  const [inputCode, setInputCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [newCode, setNewCode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [noticeMsg, setNoticeMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    setNoticeMsg('');
    setInputCode('');
    setNewCode('');
    setConfirmCode('');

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
  }, [isOpen, onClose]);

  const handleUnlock = (event: FormEvent) => {
    event.preventDefault();
    const expected = getStoredPasscode();
    if (inputCode.trim() === expected) {
      setIsUnlocked(true);
      try {
        window.localStorage.setItem(ADMIN_UNLOCKED_STORAGE_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
      setInputCode('');
      setErrorMsg('');
    } else {
      setErrorMsg('비밀번호가 일치하지 않습니다.');
    }
  };

  const handleUpdatePasscode = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = newCode.trim();
    if (cleaned.length < 4) {
      setNoticeMsg('');
      setErrorMsg('새 비밀번호는 4자 이상 입력해 주세요.');
      return;
    }
    if (cleaned !== confirmCode.trim()) {
      setNoticeMsg('');
      setErrorMsg('새 비밀번호 확인이 일치하지 않습니다.');
      return;
    }
    try {
      window.localStorage.setItem(PASSCODE_STORAGE_KEY, cleaned);
      setNewCode('');
      setConfirmCode('');
      setErrorMsg('');
      setNoticeMsg('비밀번호가 저장되었습니다.');
    } catch {
      setErrorMsg('브라우저 저장소에 접근할 수 없습니다.');
    }
  };

  const handleResetPasscode = () => {
    try {
      window.localStorage.removeItem(PASSCODE_STORAGE_KEY);
      setNewCode('');
      setConfirmCode('');
      setErrorMsg('');
      setNoticeMsg(`초기 비밀번호(${DEFAULT_PASSCODE})로 초기화되었습니다.`);
    } catch {
      setErrorMsg('브라우저 저장소에 접근할 수 없습니다.');
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    try {
      window.localStorage.removeItem(ADMIN_UNLOCKED_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
    setNewCode('');
    setConfirmCode('');
    setNoticeMsg('');
    setErrorMsg('');
  };

  const navItems: { id: AdminWorkspaceTab; label: string; icon: typeof Moon }[] = [
    { id: 'poster', label: '브랜드 소개', icon: Moon },
    { id: 'registry', label: '웹 기록 · 최종 명세', icon: FileText },
    { id: 'youtube', label: '유튜브 스튜디오', icon: Play },
    { id: 'security', label: '비밀번호', icon: KeyRound },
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
            className="w-full max-w-[380px] overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-[0_24px_64px_-20px_rgba(15,23,42,0.28)]"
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
                  value={inputCode}
                  onChange={(e) => {
                    setInputCode(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="비밀번호 입력"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[14px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p className="text-[12.5px] font-medium text-rose-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                className="h-10 w-full rounded-xl bg-slate-900 text-[13.5px] font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
              >
                열기
              </button>
            </form>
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
              {activeTab === 'security' && (
                <div className="mx-auto w-full max-w-[460px] rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[14px] font-bold text-slate-900">
                      <KeyRound className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      <span>관리자 비밀번호 수정</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetPasscode}
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-400 transition-colors hover:text-slate-700 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>기본값 복원</span>
                    </button>
                  </div>

                  <p className="mt-1.5 text-[12.5px] text-slate-500">
                    초기 비밀번호는 <span className="font-mono font-semibold text-slate-700">haebol</span> 입니다. 변경한 비밀번호는 현재 브라우저에 저장됩니다.
                  </p>

                  <form
                    onSubmit={handleUpdatePasscode}
                    className="mt-4 flex flex-col gap-2.5"
                  >
                    <input
                      type="password"
                      value={newCode}
                      onChange={(e) => {
                        setNewCode(e.target.value);
                        if (errorMsg) setErrorMsg('');
                        if (noticeMsg) setNoticeMsg('');
                      }}
                      placeholder="새 비밀번호 (4자 이상)"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                    />
                    <input
                      type="password"
                      value={confirmCode}
                      onChange={(e) => {
                        setConfirmCode(e.target.value);
                        if (errorMsg) setErrorMsg('');
                        if (noticeMsg) setNoticeMsg('');
                      }}
                      placeholder="새 비밀번호 확인"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                    />

                    {errorMsg && (
                      <p className="text-[12.5px] font-medium text-rose-600">{errorMsg}</p>
                    )}
                    {noticeMsg && (
                      <p className="text-[12.5px] font-medium text-emerald-600">
                        {noticeMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-1 h-10 w-full rounded-xl bg-slate-900 text-[13.5px] font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
                    >
                      비밀번호 변경 저장
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
