import React from 'react';
import { 
  Wallet, 
  Cloud, 
  CloudOff, 
  RefreshCw, 
  Lock, 
  Download, 
  PlusCircle, 
  PieChart, 
  ListFilter, 
  Sliders,
  ExternalLink,
  FileSpreadsheet
} from 'lucide-react';
import { UserSettings } from '../types';

interface HeaderProps {
  isOnline: boolean;
  isDriveConnected: boolean;
  userEmail?: string;
  isSyncing: boolean;
  settings: UserSettings;
  onOpenQuickAdd: () => void;
  onOpenDriveModal: () => void;
  onOpenSecurityModal: () => void;
  onOpenExportModal: () => void;
  onOpenBudgetModal: () => void;
  onSyncDrive: () => void;
  activeTab: 'summary' | 'transactions' | 'analytics';
  setActiveTab: (tab: 'summary' | 'transactions' | 'analytics') => void;
}

export const Header: React.FC<HeaderProps> = ({
  isOnline,
  isDriveConnected,
  userEmail,
  isSyncing,
  settings,
  onOpenQuickAdd,
  onOpenDriveModal,
  onOpenSecurityModal,
  onOpenExportModal,
  onOpenBudgetModal,
  onSyncDrive,
  activeTab,
  setActiveTab,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2">
          {/* Brand & App Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-xs">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg tracking-tight leading-none text-slate-900">
                รายรับ-รายจ่ายประจำวัน
              </h1>
              <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                <span>บันทึกง่าย • สรุปอัตโนมัติ</span>
                <span className="hidden sm:inline">• Google Drive Sync</span>
              </p>
            </div>
          </div>

          {/* Right Action Badges & Control Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Online / Offline status indicator */}
            <div 
              className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 border transition-all ${
                isOnline 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
              title={isOnline ? 'ออนไลน์ - พร้อมซิงค์ข้อมูล' : 'ออฟไลน์ - บันทึกในเครื่องอัตโนมัติ'}
            >
              <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              <span className="hidden xs:inline">{isOnline ? 'ออนไลน์' : 'ออฟไลน์'}</span>
            </div>

            {/* Google Drive Status Button */}
            <button
              onClick={onOpenDriveModal}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-all ${
                isDriveConnected
                  ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
              }`}
            >
              {isSyncing ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-600" />
              ) : isDriveConnected ? (
                <Cloud className="w-3.5 h-3.5 text-blue-600" />
              ) : (
                <CloudOff className="w-3.5 h-3.5 text-slate-400" />
              )}
              <span className="hidden sm:inline">
                {isDriveConnected ? (userEmail ? userEmail.split('@')[0] : 'Google Drive') : 'ซิงค์ Google Drive'}
              </span>
            </button>

            {/* Quick Manual Sync Button */}
            {isDriveConnected && isOnline && (
              <button
                onClick={onSyncDrive}
                disabled={isSyncing}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 disabled:opacity-50 transition-colors"
                title="ซิงค์ข้อมูลทันที"
              >
                <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin text-emerald-600' : ''}`} />
              </button>
            )}

            {/* PIN Security Button */}
            <button
              onClick={onOpenSecurityModal}
              className={`p-1.5 rounded-lg border transition-colors ${
                settings.isPinEnabled
                  ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
              }`}
              title={settings.isPinEnabled ? 'ล็อครหัสผ่าน PIN' : 'ตั้งรหัส PIN ป้องกันข้อมูล'}
            >
              <Lock className="w-4 h-4" />
            </button>

            {/* Budget Settings */}
            <button
              onClick={onOpenBudgetModal}
              className="p-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 transition-colors"
              title="ตั้งค่าเป้าหมายงบประมาณ"
            >
              <Sliders className="w-4 h-4" />
            </button>

            {/* Excel Import/Export File Button */}
            <button
              onClick={onOpenExportModal}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 text-xs font-medium flex items-center gap-1 transition-colors"
              title="นำเข้าหรือส่งออกไฟล์ Excel / CSV"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <span className="hidden md:inline">นำเข้า/ส่งออก Excel</span>
            </button>

            {/* Quick Add Button */}
            <button
              onClick={onOpenQuickAdd}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-sm shadow-emerald-600/20 transition-all active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>บันทึกรายการ</span>
            </button>
          </div>
        </div>

        {/* Bottom Navigation Tabs */}
        <nav className="flex items-center gap-2 mt-3 pt-2 border-t border-slate-200/80 text-xs font-medium overflow-x-auto">
          <button
            onClick={() => setActiveTab('summary')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'summary'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>ภาพรวมประจำเดือน</span>
          </button>

          <button
            onClick={() => setActiveTab('transactions')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'transactions'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
            <span>ประวัติรายการ</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'analytics'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <PieChart className="w-3.5 h-3.5" />
            <span>กราฟวิเคราะห์</span>
          </button>

          {settings.googleSheetUrl && (
            <a
              href={settings.googleSheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto text-xs text-blue-600 hover:underline flex items-center gap-1 py-1 px-2 rounded hover:bg-blue-50 font-medium"
            >
              <span>เปิด Google Sheet</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </nav>
      </div>
    </header>
  );
};
