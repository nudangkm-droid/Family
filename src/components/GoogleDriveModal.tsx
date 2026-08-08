import React, { useState } from 'react';
import { 
  X, 
  Cloud, 
  CloudOff, 
  RefreshCw, 
  CheckCircle, 
  ExternalLink, 
  ShieldCheck, 
  Database,
  FileSpreadsheet,
  Lock
} from 'lucide-react';
import { getAuthUrl, initGoogleSheet, syncToGoogleSheet, logoutGoogle } from '../services/googleSheets';
import { UserSettings } from '../types';

interface GoogleDriveModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDriveConnected: boolean;
  userEmail?: string;
  isSyncing: boolean;
  settings: UserSettings;
  onRefreshAuth: () => void;
}

export const GoogleDriveModal: React.FC<GoogleDriveModalProps> = ({
  isOpen,
  onClose,
  isDriveConnected,
  userEmail,
  isSyncing,
  settings,
  onRefreshAuth,
}) => {
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  if (!isOpen) return null;

  const handleConnect = async () => {
    setLoading(true);
    setStatusMsg('กำลังเปิดหน้าต่างลงชื่อเข้าใช้ Google Drive...');
    const url = await getAuthUrl();
    if (url) {
      // Open OAuth popup window
      const popup = window.open(url, 'google_oauth_popup', 'width=550,height=650');
      
      // Listen for postMessage from OAuth callback
      const messageListener = (event: MessageEvent) => {
        if (event.data && event.data.type === 'OAUTH_SUCCESS') {
          window.removeEventListener('message', messageListener);
          setStatusMsg('เชื่อมต่อสำเร็จ! กำลังสร้างไฟล์ Google Sheets...');
          setTimeout(async () => {
            const initRes = await initGoogleSheet();
            if (initRes.success) {
              await syncToGoogleSheet(initRes.sheetId);
              setStatusMsg('ซิงค์ฐานข้อมูลไปยัง Google Drive เรียบร้อยแล้ว!');
            }
            onRefreshAuth();
            setLoading(false);
          }, 1000);
        }
      };

      window.addEventListener('message', messageListener);
    } else {
      setStatusMsg('เกิดข้อผิดพลาดในการดึง Auth URL');
      setLoading(false);
    }
  };

  const handleSyncNow = async () => {
    setLoading(true);
    setStatusMsg('กำลังส่งข้อมูลไปยัง Google Sheets ใน Google Drive...');
    let sheetId = settings.googleSheetId;

    if (!sheetId) {
      const initRes = await initGoogleSheet();
      if (initRes.success) {
        sheetId = initRes.sheetId;
      }
    }

    if (sheetId) {
      const result = await syncToGoogleSheet(sheetId);
      if (result.success) {
        setStatusMsg(`ซิงค์ข้อมูลสำเร็จ (${result.count || 0} รายการ) เวลา ${new Date().toLocaleTimeString('th-TH')}`);
      } else {
        setStatusMsg(`เกิดข้อผิดพลาด: ${result.error || 'ไม่สามารถซิงค์ได้'}`);
      }
    }
    setLoading(false);
  };

  const handleDisconnect = async () => {
    setLoading(true);
    await logoutGoogle();
    onRefreshAuth();
    setStatusMsg('ยกเลิกการเชื่อมต่อเรียบร้อยแล้ว');
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                ระบบจัดการฐานข้อมูล Google Drive / Google Sheets
              </h2>
              <p className="text-[11px] text-slate-500">
                เก็บข้อมูลบน Google Drive ส่วนตัวของคุณ ปลอดภัย 100%
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs">
          {/* Connection Status Box */}
          <div className={`p-4 rounded-2xl border ${
            isDriveConnected
              ? 'bg-blue-50 border-blue-200 text-blue-900'
              : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm">
                {isDriveConnected ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                    <span>เชื่อมต่อกับ Google Drive แล้ว</span>
                  </>
                ) : (
                  <>
                    <CloudOff className="w-5 h-5 text-slate-400" />
                    <span>ยังไม่ได้เชื่อมต่อ Google Drive</span>
                  </>
                )}
              </div>

              {isDriveConnected && userEmail && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-medium border border-blue-200">
                  {userEmail}
                </span>
              )}
            </div>

            <p className="text-[11px] mt-2 text-slate-600 leading-relaxed">
              {isDriveConnected
                ? 'ระบบจะสร้างและบันทึกข้อมูลรายรับ-รายจ่ายของคุณลงในสเปรดชีตชื่อ Daily_Income_Expense_Tracker ใน Google Drive ของคุณเองอัตโนมัติ'
                : 'เมื่อเชื่อมต่อ Google Drive ข้อมูลของคุณจะถูกซิงค์เป็นไฟล์ Google Sheets บนบัญชีของคุณ ทำให้คุณเข้าถึงข้อมูลได้จากทุกอุปกรณ์และปลอดภัยไร้กังวล'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            {!isDriveConnected ? (
              <button
                onClick={handleConnect}
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 active:scale-[0.99] transition-all disabled:opacity-50"
              >
                <Cloud className="w-5 h-5" />
                <span>{loading ? 'กำลังเชื่อมต่อ...' : 'เชื่อมต่อ Google Drive ทันที'}</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleSyncNow}
                  disabled={loading || isSyncing}
                  className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${loading || isSyncing ? 'animate-spin' : ''}`} />
                  <span>ซิงค์ข้อมูลตอนนี้</span>
                </button>

                <button
                  onClick={handleDisconnect}
                  disabled={loading}
                  className="py-3 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-rose-600 font-bold text-xs flex items-center justify-center gap-2 border border-slate-300 transition-all disabled:opacity-50"
                >
                  <CloudOff className="w-4 h-4" />
                  <span>ยกเลิกการเชื่อมต่อ</span>
                </button>
              </div>
            )}
          </div>

          {statusMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-emerald-800 font-medium text-[11px] animate-fade-in">
              {statusMsg}
            </div>
          )}

          {/* Direct Sheet Link */}
          {settings.googleSheetUrl && (
            <a
              href={settings.googleSheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-blue-700 font-bold text-xs flex items-center justify-between hover:bg-blue-50/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>เปิดแผ่นงานสเปรดชีตใน Google Drive</span>
              </div>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {/* Security Guarantee Box */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>การคุ้มครองความเป็นส่วนตัวขั้นสูง (Data Security)</span>
            </div>
            <ul className="list-disc pl-4 space-y-1">
              <li>แอปพลิเคชันเข้าถึงเฉพาะไฟล์สเปรดชีตที่แอปสร้างขึ้นเองเท่านั้น (drive.file scope)</li>
              <li>ไม่มีการส่งข้อมูลการเงินของคุณไปยังเซิร์ฟเวอร์ภายนอกอื่นใด</li>
              <li>ใช้งานโหมดออฟไลน์ได้เสมอ ระบบจะรอคิวซิงค์กลับไปยัง Google Drive เมื่อเชื่อมต่อเน็ต</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
