import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ChevronLeft, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle,
  PiggyBank,
  Calendar,
  Sparkles
} from 'lucide-react';
import { MonthlyStats } from '../types';

interface MonthlySummaryCardsProps {
  currentMonth: string; // YYYY-MM
  onMonthChange: (newMonth: string) => void;
  stats: MonthlyStats;
  currency?: string;
  onOpenBudgetModal: () => void;
  onOpenPlanLoaderModal?: () => void;
}

export const MonthlySummaryCards: React.FC<MonthlySummaryCardsProps> = ({
  currentMonth,
  onMonthChange,
  stats,
  currency = '฿',
  onOpenBudgetModal,
  onOpenPlanLoaderModal,
}) => {
  // Format YYYY-MM into Thai Month display e.g. "สิงหาคม 2026"
  const formatThaiMonth = (monthStr: string) => {
    const [year, m] = monthStr.split('-');
    const date = new Date(parseInt(year), parseInt(m) - 1, 1);
    const thaiMonths = [
      'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
      'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];
    return `${thaiMonths[date.getMonth()]} ${parseInt(year) + 543}`;
  };

  const handlePrevMonth = () => {
    const [y, m] = currentMonth.split('-').map(Number);
    const date = new Date(y, m - 2, 1);
    const newY = date.getFullYear();
    const newM = String(date.getMonth() + 1).padStart(2, '0');
    onMonthChange(`${newY}-${newM}`);
  };

  const handleNextMonth = () => {
    const [y, m] = currentMonth.split('-').map(Number);
    const date = new Date(y, m, 1);
    const newY = date.getFullYear();
    const newM = String(date.getMonth() + 1).padStart(2, '0');
    onMonthChange(`${newY}-${newM}`);
  };

  const { totalIncome, totalExpense, netBalance, budgetStatus } = stats;

  return (
    <div className="space-y-4">
      {/* Month Picker Header */}
      <div className="flex items-center justify-between bg-white border border-slate-200/80 rounded-2xl p-3 shadow-xs">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-600" />
          <h2 className="text-sm font-bold text-slate-800">
            สรุปยอดการเงินประจำเดือน
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {onOpenPlanLoaderModal && (
            <button
              onClick={onOpenPlanLoaderModal}
              className="px-2.5 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 hover:bg-teal-100 text-xs font-semibold flex items-center gap-1 transition-all"
              title="โหลดแผนประมาณการรายจ่ายประจำเดือนเข้าสู่ประวัติรายการ"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span className="hidden sm:inline">โหลดแผนประจำเดือน</span>
            </button>
          )}

          <button
            onClick={handlePrevMonth}
            className="p-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            title="เดือนก่อนหน้า"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs sm:text-sm font-bold text-emerald-600 min-w-[120px] text-center">
            {formatThaiMonth(currentMonth)}
          </span>

          <button
            onClick={handleNextMonth}
            className="p-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            title="เดือนถัดไป"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Primary 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Income Card */}
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 text-slate-800 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-emerald-700 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span>รายรับรวม (Income)</span>
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-100/80 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black tracking-tight text-emerald-700">
              +{totalIncome.toLocaleString()} <span className="text-sm font-normal">{currency}</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">รายได้ทั้งหมดที่บันทึกในเดือนนี้</p>
          </div>
        </div>

        {/* Expense Card */}
        <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 text-slate-800 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-rose-700 flex items-center gap-1">
              <TrendingDown className="w-4 h-4" />
              <span>รายจ่ายรวม (Expense)</span>
            </span>
            <div className="w-8 h-8 rounded-xl bg-rose-100/80 border border-rose-200 flex items-center justify-center text-rose-700">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black tracking-tight text-rose-700">
              -{totalExpense.toLocaleString()} <span className="text-sm font-normal">{currency}</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">ค่าใช้จ่ายทั้งหมดในเดือนนี้</p>
          </div>
        </div>

        {/* Net Balance Card */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 text-slate-800 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600 flex items-center gap-1">
              <Wallet className="w-4 h-4 text-emerald-600" />
              <span>ยอดคงเหลือสุทธิ (Net Balance)</span>
            </span>
            <div className={`w-8 h-8 rounded-xl border flex items-center justify-center ${
              netBalance >= 0 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                : 'bg-rose-50 border-rose-200 text-rose-600'
            }`}>
              <PiggyBank className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className={`text-2xl font-black tracking-tight ${netBalance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {netBalance >= 0 ? '+' : ''}{netBalance.toLocaleString()} <span className="text-sm font-normal">{currency}</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              {netBalance >= 0 ? 'เงินออมคงเหลือสุทธิในเดือนนี้' : 'ยอดติดลบ! รายจ่ายมากกว่ารายรับ'}
            </p>
          </div>
        </div>
      </div>

      {/* Budget & Spending Alert Progress Card */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/80 text-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            {budgetStatus.isOverBudget ? (
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            ) : budgetStatus.percentageUsed >= 80 ? (
              <AlertTriangle className="w-4 h-4 text-amber-600" />
            ) : (
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            )}
            <span className="font-bold text-slate-800">
              สถานะงบประมาณประจำเดือน (Monthly Budget Tracker)
            </span>
          </div>

          <button
            onClick={onOpenBudgetModal}
            className="text-xs text-emerald-600 hover:text-emerald-700 hover:underline font-medium"
          >
            ปรับแต่งเป้าหมายงบ
          </button>
        </div>

        {budgetStatus.totalBudget > 0 ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">
                ใช้ไปแล้ว <span className="font-bold text-slate-800">{budgetStatus.totalSpent.toLocaleString()} {currency}</span> จากงบ {budgetStatus.totalBudget.toLocaleString()} {currency}
              </span>
              <span className={`font-bold ${
                budgetStatus.isOverBudget 
                  ? 'text-rose-600' 
                  : budgetStatus.percentageUsed >= 80 
                    ? 'text-amber-600' 
                    : 'text-emerald-600'
              }`}>
                {budgetStatus.percentageUsed.toFixed(1)}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  budgetStatus.isOverBudget 
                    ? 'bg-rose-500' 
                    : budgetStatus.percentageUsed >= 80 
                      ? 'bg-amber-500' 
                      : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(budgetStatus.percentageUsed, 100)}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
              <span>
                {budgetStatus.isOverBudget ? (
                  <span className="text-rose-600 font-semibold">⚠️ ใช้เกินเป้าหมายไป {(budgetStatus.totalSpent - budgetStatus.totalBudget).toLocaleString()} {currency}</span>
                ) : (
                  <span>คงเหลือใช้ได้อีก <span className="text-emerald-600 font-semibold">{budgetStatus.remaining.toLocaleString()} {currency}</span></span>
                )}
              </span>
              <span>เป้าหมายงบ: {budgetStatus.totalBudget.toLocaleString()} {currency}</span>
            </div>
          </div>
        ) : (
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
            <span>ยังไม่ได้กำหนดงบประมาณประจำเดือนนี้</span>
            <button
              onClick={onOpenBudgetModal}
              className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200"
            >
              ตั้งค่างบประมาณ
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
