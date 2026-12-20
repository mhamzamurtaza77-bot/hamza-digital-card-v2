import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeBoxProps {
  value: string;
  size?: number;
}

export function QrCodeBox({ value, size = 180 }: QrCodeBoxProps) {
  const [dataUrl, setDataUrl] = useState<string>('');
  const [failed, setFailed] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    QRCode.toDataURL(value, {
      width: size * 2,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) {
          setDataUrl(url);
          setFailed(false);
        }
      })
      .catch(() => {
        if (active) {
          setFailed(true);
        }
      });

    return () => {
      active = false;
    };
  }, [value, size]);

  return (
    <div
      className="flex items-center justify-center rounded-2xl bg-white p-3 shadow-[0_10px_28px_-12px_rgba(14,17,23,0.16)] border border-[#ECE8E0]"
      style={{ width: size + 24, height: size + 24 }}
    >
      {failed ? (
        <div className="flex h-full w-full items-center justify-center rounded-lg bg-[#FAF8F4] px-4 text-center text-xs font-medium text-[#5A6270]">
          Scan unavailable. Use portfolio link on the card.
        </div>
      ) : dataUrl ? (
        <img
          src={dataUrl}
          alt={`QR code linking to ${value}`}
          width={size}
          height={size}
          className="block rounded-md object-contain"
          style={{ width: size, height: size, imageRendering: 'pixelated' }}
          referrerPolicy="no-referrer"
        />
      ) : (
        <div
          className="rounded-md bg-[#F2EFE9]"
          style={{ width: size, height: size }}
          aria-label="Generating QR code"
        />
      )}
    </div>
  );
}
