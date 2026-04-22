const EMPLOYEE_STORAGE_KEY = 'nhan-vien-data';

const CHUC_VU_OPTIONS = ['Nhân viên', 'Trưởng nhóm', 'Trưởng phòng', 'Giám đốc'];
const PHONG_BAN_OPTIONS = ['Kế toán', 'Hành chính', 'Kỹ thuật', 'Kinh doanh', 'Nhân sự'];
export const TRANG_THAI_NHAN_VIEN = {
  THU_VIEC: 'THU_VIEC',
  DA_KY_HOP_DONG: 'DA_KY_HOP_DONG',
  NGHI_PHEP: 'NGHI_PHEP',
  DA_THOI_VIEC: 'DA_THOI_VIEC',
} as const;

const TRANG_THAI_OPTIONS = [
  { label: 'Thử việc', value: TRANG_THAI_NHAN_VIEN.THU_VIEC as NhanVien.ETrangThaiNhanVien },
  {
    label: 'Đã ký hợp đồng',
    value: TRANG_THAI_NHAN_VIEN.DA_KY_HOP_DONG as NhanVien.ETrangThaiNhanVien,
  },
  { label: 'Nghỉ phép', value: TRANG_THAI_NHAN_VIEN.NGHI_PHEP as NhanVien.ETrangThaiNhanVien },
  {
    label: 'Đã thôi việc',
    value: TRANG_THAI_NHAN_VIEN.DA_THOI_VIEC as NhanVien.ETrangThaiNhanVien,
  },
];

const SAMPLE_DATA: NhanVien.IRecord[] = [
  {
    _id: 'nv-001',
    maNhanVien: 'NV0001',
    hoTen: 'Nguyen Van An',
    chucVu: 'Nhân viên',
    phongBan: 'Kế toán',
    luong: 12000000,
    trangThai: TRANG_THAI_NHAN_VIEN.THU_VIEC as NhanVien.ETrangThaiNhanVien,
    ngayVaoLam: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'nv-002',
    maNhanVien: 'NV0002',
    hoTen: 'Tran Thi Binh',
    chucVu: 'Trưởng nhóm',
    phongBan: 'Kinh doanh',
    luong: 18000000,
    trangThai: TRANG_THAI_NHAN_VIEN.DA_KY_HOP_DONG as NhanVien.ETrangThaiNhanVien,
    ngayVaoLam: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const parseStorage = (): NhanVien.IRecord[] => {
  try {
    const raw = localStorage.getItem(EMPLOYEE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as NhanVien.IRecord[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (error) {
    return [];
  }
};

export const saveEmployeesToStorage = (data: NhanVien.IRecord[]) => {
  localStorage.setItem(EMPLOYEE_STORAGE_KEY, JSON.stringify(data));
};

export const getEmployeesFromStorage = (): NhanVien.IRecord[] => {
  const data = parseStorage();
  if (data.length) return data;
  saveEmployeesToStorage(SAMPLE_DATA);
  return SAMPLE_DATA;
};

export const generateEmployeeCode = (employees: NhanVien.IRecord[]) => {
  const maxCode = employees.reduce((max, item) => {
    const value = Number((item.maNhanVien ?? '').replace('NV', ''));
    if (Number.isNaN(value)) return max;
    return Math.max(max, value);
  }, 0);

  return `NV${String(maxCode + 1).padStart(4, '0')}`;
};

export const canDeleteEmployee = (status: NhanVien.ETrangThaiNhanVien) => {
  return (
    status === TRANG_THAI_NHAN_VIEN.THU_VIEC || status === TRANG_THAI_NHAN_VIEN.DA_THOI_VIEC
  );
};

export const nhanVienOptions = {
  chucVu: CHUC_VU_OPTIONS,
  phongBan: PHONG_BAN_OPTIONS,
  trangThai: TRANG_THAI_OPTIONS,
};
