import React from 'react';
import { useLocation } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export const GenericPage = () => {
  const location = useLocation();
  const path = location.pathname;

  let title = '頁面';
  let description = '此頁面正在建置中...';

  // Map path to title and description based on the provided requirements
  if (path.includes('/warranty/customer')) {
    title = '客戶資料維護';
    description = '前端客戶登入帳號管理';
  } else if (path.includes('/warranty/complaint-external')) {
    title = '客訴單管理(外)';
    description = '收單(售服美端、其他客戶) -> 追蹤處理進度(工廠) -> 回覆美端';
  } else if (path.includes('/warranty/complaint-internal')) {
    title = '客訴單管理(內)';
    description = '內部客訴處理流程與記錄。';
  } else if (path.includes('/reports/failure-analysis')) {
    title = '故障案件分析';
    description = '按客訴回報收集資料，作出故障原因、頻率、零件分析，提供工廠改善。';
  } else if (path.includes('/reports/monthly-complaint')) {
    title = '每月客訴總表';
    description = '含理賠零件、工資/工時報表、客訴回覆率、發貨率、結案率。';
  } else if (path.includes('/reports/countermeasure-timeliness')) {
    title = '對策時效性報表';
    description = '有實際回覆天數、標出未達標、差異天數。';
  } else if (path.includes('/reports/warranty-registration')) {
    title = '保固註冊總表';
    description = '所有保固註冊資料總覽。';
  } else if (path.includes('/surveys/complaint/questionnaire')) {
    title = '客訴問卷維護';
    description = '客訴滿意度調查問卷題目與選項設定。';
  } else if (path.includes('/surveys/complaint/records')) {
    title = '客訴滿意度記錄查詢';
    description = '查詢客戶填寫的客訴滿意度調查結果。';
  } else if (path.includes('/surveys/new-product/questionnaire')) {
    title = '新品問卷維護';
    description = '新品滿意度調查問卷題目與選項設定。';
  } else if (path.includes('/surveys/new-product/send')) {
    title = '滿意度調查發送';
    description = '每年12月自動提醒發送新品滿意度調查。';
  } else if (path.includes('/surveys/new-product/records')) {
    title = '新品滿意度記錄查詢';
    description = '查詢客戶填寫的新品滿意度調查結果。';
  } else if (path.includes('/quality/production/checklist-settings')) {
    title = '生產自主檢查表設定';
    description = '1.檢查表內容，工段、項次、檢驗內容、檢測方式、檢測工具、標準值、實測值、日期、生產人員、抽查人員、圖檔上傳。2.檢測標準值、實際值，會有數值、拍照、選單，三種方式。3.項目可上傳SOP檔案。4.規劃版本。';
  } else if (path.includes('/quality/production/records-query')) {
    title = '生產自主檢查紀錄查詢';
    description = '可查看檢查結果、生產履歷表。';
  } else if (path.includes('/quality/vehicle/checklist-settings')) {
    title = '品保成車檢查表設定';
    description = '1.維護檢查表內容，檢驗順序、項目、項次、檢驗內容、判定、異常內容備註。2.檢測判定會有Y、N、覆驗、拍照。3.項目可上傳SOP檔案。4.規劃版本。';
  } else if (path.includes('/quality/vehicle/records-query')) {
    title = '品保成車檢查紀錄查詢';
    description = '可查看檢查結果、生產履歷表。';
  } else if (path.includes('/quality/reports/fpy-stats')) {
    title = '月(週)直通率統計';
    description = '無異常台數 / 初驗車總台數';
  } else if (path.includes('/quality/reports/rework-details')) {
    title = '各單位每月(週)異常返工明細';
    description = '機型 / 機號(製造號碼) / 桅桿號碼 / 單位別 / 異常類別 / 異常問題';
  } else if (path.includes('/quality/reports/rework-totals')) {
    title = '各單位每月(週)異常返工總件數';
    description = '異常件數、單位別';
  } else if (path.includes('/quality/reports/avg-rework')) {
    title = '每月(週)平均單台異常返工件數';
    description = '總異常件數 / 初驗車總台數';
  } else if (path.includes('/quality/reports/rework-alerts')) {
    title = '各單位每月(週)新增/重覆異常返工項目';
    description = '警示失控問題';
  } else if (path.includes('/quality/reports/top-10-rework')) {
    title = '各單位每月(週)前十大返工異常明細';
    description = '異常趨勢報表';
  } else if (path.includes('/quality/reports/charts')) {
    title = '前述各項直方圖、曲線圖、柏拉圖';
    description = '可視化圖表';
  } else if (path.includes('/quality/reports/abnormal-db')) {
    title = '異常項目明細/歸類(Data Base)';
    description = '成車檢驗異常總表(機型 / 機號(製造號碼) / 桅桿號碼 / 單位別 / 異常類別/ 異常問題)';
  } else if (path.includes('/quality/query/production-history')) {
    title = '生產履歷表';
    description = '可以用料號所有機號。';
  } else if (path.includes('/quality/codes/abnormal-status')) {
    title = '異常狀況代碼';
    description = '1.針對成車檢查項目設定異常狀況代碼資料。2.乘車檢查可以以下拉選單方式選取異常代碼。';
  } else if (path.includes('/system/org')) {
    title = '組織管理';
    description = '可依照不同權責區分設定單位組織架構，可介接。';
  } else if (path.includes('/system/unit')) {
    title = '單位管理';
    description = '維護單位資料，可介接。';
  } else if (path.includes('/system/users')) {
    title = '人員帳號管理';
    description = '維護人員資料及帳號設定，可介接。';
  } else if (path.includes('/system/permissions/groups')) {
    title = '權限群組設定';
    description = '依權限群組分區功能，無權限、可瀏覽、可增刪改。';
  } else if (path.includes('/system/permissions/batch')) {
    title = '權限批次設定';
    description = '設定人員權限群組。';
  } else if (path.includes('/system/settings/parameters')) {
    title = '系統參數設定';
    description = '系統相關設定維護。';
  } else if (path.includes('/system/settings/menus')) {
    title = '系統選單維護';
    description = '維護系統左側導覽選單結構。';
  } else if (path.includes('/system/settings/audit-logs')) {
    title = '異動記錄查詢';
    description = '查詢系統資料的新增、修改、刪除記錄。';
  } else if (path.includes('/system/settings/login-logs')) {
    title = '登入記錄查詢';
    description = '查詢使用者登入系統的歷史記錄。';
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <p className="text-gray-500">{description}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>功能開發中</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">
            此頁面 ({path}) 的詳細功能正在開發中，請稍後再試。
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
