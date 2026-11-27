import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, X } from 'lucide-react';
import { downloadCanvasAsPng } from '../utils/canvasCharacters';
import {
  BRAND_POSTER_HEIGHT,
  BRAND_POSTER_WIDTH,
  renderBrandPosterToCanvas,
} from '../utils/generateBrandPosterImage';

interface BrandGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BrandGuideModal({ isOpen, onClose }: BrandGuideModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const attachCanvasRef = useCallback((node: HTMLCanvasElement | null) => {
    canvasRef.current = node;
    if (!node) return;
    renderBrandPosterToCanvas(node);
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready
        .then(() => {
          if (canvasRef.current === node) {
            renderBrandPosterToCanvas(node);
          }
        })
        .catch(() => {
          // Initial synchronous render already displayed
        });
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    renderBrandPosterToCanvas(canvasRef.current);
    downloadCanvasAsPng(canvasRef.current, 'haebol-brand-guide.png');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="HAEBOL 브랜드 소개 이미지"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[3px] sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex h-[88vh] w-full max-w-[680px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F6F8FB] shadow-[0_24px_64px_-20px_rgba(15,23,42,0.3)]"
          >
            {/* Quiet modal top bar */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200/80 bg-white px-4 py-3 sm:px-5">
              <span className="text-[14px] font-semibold tracking-[-0.01em] text-slate-800 whitespace-nowrap">
                HAEBOL 브랜드 소개
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[12.5px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>이미지 저장</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="닫기"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Guaranteed visible, high-DPI scrollable brand poster canvas */}
            <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
              <canvas
                ref={attachCanvasRef}
                width={BRAND_POSTER_WIDTH * 2}
                height={BRAND_POSTER_HEIGHT * 2}
                aria-label="HAEBOL 전체 브랜드, 서비스 구성, 도메인 구성, 역할 구분 및 시작 배경 안내 이미지"
                className="mx-auto block h-auto w-full rounded-xl bg-white shadow-xs"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
