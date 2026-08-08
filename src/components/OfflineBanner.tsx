import React from 'react';
import { WifiOff, RefreshCw, CheckCircle2 } from 'lucide-react';

interface OfflineBannerProps {
  isOnline: boolean;
  unSyncedCount: number;
  onSyncDrive: () => void;
  isSyncing: boolean;
  isDriveConnected: boolean;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({
  isOnline,
  unSyncedCount,
  onSyncDrive,
  isSyncing,
  isDriveConnected,
}) => {
  if (isOnline && unSyncedCount === 0) return null;

  return (
    <div className="bg-slate-100 border-b border-slate-200 text-xs px-4 py-2 text-slate-800">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
        {!isOnline ? (
          <div className="flex items-center gap-2 text-amber-700 font-semibold">
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>กำลังใช้งานในโหมดออฟไลน์ (Offline Mode) - ระบบจะบันทึกข้อมูลในเครื่องอัตโนมัติ</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-blue-700 font-semibold">
            <RefreshCw className="w-4 h-4 shrink-0" />
            <span>มีข้อมูลใหม่ {unSyncedCount} รายการ ที่ยังไม่ได้ซิงค์ลง Google Drive</span>
          </div>
        )}

        {isDriveConnected && isOnline && unSyncedCount > 0 && (
          <button
            onClick={onSyncDrive}
            disabled={isSyncing}
            className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>ซิงค์ทันที</span>
          </button>
        )}
      </div>
    </div>
  );
};
