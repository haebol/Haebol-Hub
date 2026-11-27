import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { KeyRound, Lock, Moon, Play, RotateCcw, X } from 'lucide-react';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBrandGuide: () => void;
  onOpenYoutubeStudio: () => void;
}

const PASSCODE_STORAGE_KEY = 'haebol_admin_passcode_v1';
const DEFAULT_PASSCODE = 'haebol';

function getStoredPasscode(): string {
  if (typeof window === 'undefined') return DEFAULT_PASSCODE;
  try {
    return window.localStorage.getItem(PASSCODE_STORAGE_KEY) || DEFAULT_PASSCODE;
  } catch {
    return DEFAULT_PASSCODE;
  }
}

export function AdminPanelModal({
  isOpen,
  onClose,
  onOpenBrandGuide,
  onOpenYoutubeStudio,
}: AdminPanelModalProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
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

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleUnlock = (event: FormEvent) => {
    event.preventDefault();
    const expected = getStoredPasscode();
    if (inputCode.trim() === expected) {
      setIsUnlocked(true);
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
    setNewCode('');
    setConfirmCode('');
    setNoticeMsg('');
    setErrorMsg('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="HAEBOL 관리자 탭"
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
            className="w-full max-w-[420px] overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-[0_24px_64px_-20px_rgba(15,23,42,0.28)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span className="text-[14px] font-bold tracking-[-0.01em] text-slate-900">
                  HAEBOL 관리자
                </span>
              </div>

              <div className="flex items-center gap-1">
                {isUnlocked && (
                  <button
                    type="button"
                    onClick={handleLock}
                    className="h-7 rounded-md px-2 text-[12px] font-medium text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                  >
                    잠금
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="관리자 창 닫기"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-5">
              {!isUnlocked ? (
                <form onSubmit={handleUnlock} className="flex flex-col gap-3.5">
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
                    <p className="text-[12.5px] font-medium text-rose-600">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="h-10 w-full rounded-xl bg-slate-900 text-[13.5px] font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
                  >
                    열기
                  </button>
                </form>
              ) : (
                <div className="flex flex-col gap-4">
                  {/* Relocated 2 tools: Brand Guide (Moon) & YouTube Studio (Play) */}
                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenBrandGuide();
                      }}
                      className="group flex w-full items-center gap-3.5 rounded-xl border border-slate-200/85 bg-slate-50/60 p-3.5 text-left transition-colors hover:border-slate-300 hover:bg-white cursor-pointer"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200/90 text-white transition-colors group-hover:bg-slate-800">
                        <Moon className="h-4 w-4 fill-white text-white" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[14px] font-bold text-slate-900">
                          브랜드 소개 이미지
                        </div>
                        <div className="mt-0.5 text-[12px] text-slate-500">
                          HAEBOL 브랜드 구성 · 도메인 · 시작 배경 한 장 보기
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenYoutubeStudio();
                      }}
                      className="group flex w-full items-center gap-3.5 rounded-xl border border-slate-200/85 bg-slate-50/60 p-3.5 text-left transition-colors hover:border-slate-300 hover:bg-white cursor-pointer"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200/90 text-white transition-colors group-hover:bg-slate-800">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-white text-white" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[14px] font-bold text-slate-900">
                          유튜브 개설 스튜디오
                        </div>
                        <div className="mt-0.5 text-[12px] text-slate-500">
                          상단 배너 · 프로필 · 소개글 · 썸네일 · 체크리스트
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Direct Password Modification Form inside Admin Panel */}
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-slate-700">
                        <KeyRound className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        <span>관리자 비밀번호 수정</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetPasscode}
                        className="inline-flex items-center gap-1 text-[11.5px] font-medium text-slate-400 transition-colors hover:text-slate-700 cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        <span>기본값 복원</span>
                      </button>
                    </div>

                    <form onSubmit={handleUpdatePasscode} className="mt-2.5 flex flex-col gap-2">
                      <input
                        type="password"
                        value={newCode}
                        onChange={(e) => {
                          setNewCode(e.target.value);
                          if (errorMsg) setErrorMsg('');
                          if (noticeMsg) setNoticeMsg('');
                        }}
                        placeholder="새 비밀번호 (4자 이상)"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-900 focus:border-slate-400 focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <input
                          type="password"
                          value={confirmCode}
                          onChange={(e) => {
                            setConfirmCode(e.target.value);
                            if (errorMsg) setErrorMsg('');
                            if (noticeMsg) setNoticeMsg('');
                          }}
                          placeholder="새 비밀번호 확인"
                          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-900 focus:border-slate-400 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="h-9 rounded-lg bg-slate-900 px-3.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          변경 저장
                        </button>
                      </div>

                      {errorMsg && (
                        <p className="text-[12px] font-medium text-rose-600">{errorMsg}</p>
                      )}
                      {noticeMsg && (
                        <p className="text-[12px] font-medium text-emerald-600">{noticeMsg}</p>
                      )}
                    </form>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
