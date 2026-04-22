declare module NhanVien {
  export type ETrangThaiNhanVien =
    | 'THU_VIEC'
    | 'DA_KY_HOP_DONG'
    | 'NGHI_PHEP'
    | 'DA_THOI_VIEC';

  export interface IRecord {
    _id: string;
    maNhanVien: string;
    hoTen: string;
    chucVu: string;
    phongBan: string;
    luong: number;
    trangThai: ETrangThaiNhanVien;
    ngayVaoLam?: string | null;
    updatedAt: string;
    createdAt: string;
  }

  export interface IFormValue {
    hoTen: string;
    chucVu: string;
    phongBan: string;
    luong: number;
    trangThai: ETrangThaiNhanVien;
    ngayVaoLam?: string | null;
  }
}
