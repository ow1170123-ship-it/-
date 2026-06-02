
export enum InspectionStatus {
  Draft = '草稿',
  Incomplete = '檢驗中',
  AwaitingAbnormality = '異常待處理',
  AwaitingSupervision = '待主管審核',
  Completed = '已結案',
  Rejected = '退回補正'
}

export enum AbnormalityStatus {
  Open = '未指派',
  Assigned = '處理中',
  Resolved = '已處理',
  Verified = '已覆驗'
}

export interface InspectionItem {
  id: string;
  category: string;
  item: string;
  content: string;
  judgmentType: 'YN' | 'Value' | 'Photo' | 'Reinspect';
  standardValue?: string;
  actualValue?: string;
  result: 'OK' | 'NG' | 'NA' | 'RE' | null;
  remark?: string;
  photoUrl?: string;
  sopUrl?: string;
  isAbnormal: boolean;
  requiresReinspection: boolean;
}

export interface AbnormalityRecord {
  id: string;
  inspectionId: string;
  caseNumber: string; // 異常單號
  serialNumber: string; // 機號
  itemId: string;
  itemName: string;
  description: string;
  occurredAt: string;
  assignedTo?: string;
  status: AbnormalityStatus;
  handledAt?: string;
  resolution?: string;
  resolutionPhoto?: string;
}

export interface VehicleChecklist {
  id: string;
  serialNumber: string;
  model: string;
  productionDate: string;
  inspectorId: string;
  inspectorName: string;
  status: InspectionStatus;
  items: InspectionItem[];
  abnormalities: AbnormalityRecord[];
  supervisorId?: string;
  approvedAt?: string;
  verdict?: string; // 核准或退回備註
}

export interface ChecklistSetting {
  id: string;
  version: string;
  order: number;
  category: string;
  itemName: string;
  content: string;
  judgmentType: string;
  standardValue?: string;
  sopUrl?: string;
  isSyncErp: boolean;
}

export interface IntranetConfig {
  id: string;
  deviceName: string;
  ipRange: string;
  permissions: string[];
  lastActive: string;
}

export interface ErrorCode {
  id: string;
  code: string;
  category: string;
  name: string;
  description: string;
}

export interface HandlingMethod {
  id: string;
  code: string;
  name: string;
  description: string;
}
