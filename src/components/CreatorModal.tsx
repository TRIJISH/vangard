import { useEffect, useRef, useState } from 'react';
import { ArrowRight, UserRound, X } from 'lucide-react';
import type { CreatorProfile } from '../utils/agency';

interface CreatorModalProps {
  creator: CreatorProfile | null;
  onClose: () => void;
  onInquire: (creator: CreatorProfile) => void;
}

export function CreatorModal({ creator, onClose, onInquire }: CreatorModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [creator?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (creator) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [creator]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      aria-labelledby="creator-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-[820px] overflow-hidden rounded-[22px] border border-[#F8D7E0] bg-white p-0 text-[#1F151E] shadow-[0_32px_80px_-20px_rgba(31,21,30,0.45)]"
    >
      {creator && (
        <div className="relative grid grid-cols-1 md:grid-cols-12">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close creator profile"
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EFE3E8] bg-white/95 text-[#4A1942] shadow-sm transition-colors hover:bg-[#FDECEF] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Left Portrait */}
          <div className="md:col-span-5 bg-[#FDECEF]">
            {imageError ? (
              <div className="flex aspect-[4/5] h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FDECEF] to-[#EBD8E4] p-6 text-center">
                <UserRound className="mb-3 h-12 w-12 text-[#6D214F]/60" aria-hidden="true" />
                <span className="font-display text-2xl text-[#4A1942]">{creator.name}</span>
              </div>
            ) : (
              <img
                src={creator.imageUrl}
                alt={creator.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="aspect-[4/5] h-full w-full object-cover object-top"
              />
            )}
          </div>

          {/* Right Dossier */}
          <div className="flex flex-col justify-between p-7 md:col-span-7 md:p-9">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[0.76rem] pr-10">
                <span className="rounded-full bg-[#FDECEF] px-3 py-1 font-semibold text-[#6D214F]">
                  {creator.niche}
                </span>
                <span className="rounded-full border border-[#F8D7E0] px-3 py-1 font-medium text-[#4A1942] tabular-nums">
                  {creator.followersLabel}
                </span>
              </div>

              <h3
                id="creator-modal-title"
                className="mt-4 font-display text-[2rem] font-semibold leading-[1.15] text-[#1F151E]"
              >
                {creator.name}
              </h3>

              <p className="mt-1 text-[0.86rem] font-medium text-[#8A6A12]">
                {creator.platforms} · {creator.location}
              </p>

              <p className="mt-4 text-[0.94rem] leading-[1.7] text-[#6E5D6B]">
                {creator.bio}
              </p>

              {/* Key Performance Metrics */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-b border-[#EFE3E8] py-4">
                <div>
                  <span className="block text-[0.74rem] uppercase tracking-[0.12em] text-[#6E5D6B]">
                    Engagement Rate
                  </span>
                  <strong className="mt-1 block font-display text-[1.4rem] font-semibold text-[#4A1942] tabular-nums">
                    {creator.engagementRate}
                  </strong>
                </div>
                <div className="border-l border-[#EFE3E8] pl-4">
                  <span className="block text-[0.74rem] uppercase tracking-[0.12em] text-[#6E5D6B]">
                    Avg. Campaign Views
                  </span>
                  <strong className="mt-1 block font-display text-[1.4rem] font-semibold text-[#4A1942] tabular-nums">
                    {creator.avgCampaignViews}
                  </strong>
                </div>
              </div>

              {/* Specialties & Partners */}
              <div className="mt-5 space-y-3 text-[0.86rem]">
                <div>
                  <span className="font-semibold text-[#1F151E]">Specialties: </span>
                  <span className="text-[#6E5D6B]">{creator.specialties.join(' · ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#1F151E]">Selected Partners: </span>
                  <span className="text-[#6E5D6B]">{creator.partners.join(' · ')}</span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onInquire(creator)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4A1942] px-6 py-3 text-[0.9rem] font-medium text-white transition-colors hover:bg-[#6D214F] cursor-pointer"
              >
                Inquire About {creator.name.split(' ')[0]}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="text-[0.88rem] font-medium text-[#6E5D6B] hover:text-[#4A1942] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
