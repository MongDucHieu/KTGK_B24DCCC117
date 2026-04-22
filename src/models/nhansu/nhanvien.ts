import { message } from 'antd';
import { useMemo, useState } from 'react';
import {
  canDeleteEmployee,
  generateEmployeeCode,
  getEmployeesFromStorage,
  saveEmployeesToStorage,
} from '@/services/NhanSu/NhanVien';

export default () => {
  const [danhSach, setDanhSach] = useState<NhanVien.IRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [record, setRecord] = useState<NhanVien.IRecord | undefined>();
  const [keyword, setKeyword] = useState<string>('');
  const [chucVuFilter, setChucVuFilter] = useState<string | undefined>();
  const [phongBanFilter, setPhongBanFilter] = useState<string | undefined>();

  const getDanhSach = async () => {
    setLoading(true);
    try {
      const data = getEmployeesFromStorage();
      setDanhSach(data);
      return data;
    } catch (error) {
      message.error('Không thể tải danh sách nhân viên');
      return [];
    } finally {
      setLoading(false);
    }
  };

  const addNhanVien = async (payload: NhanVien.IFormValue) => {
    try {
      const currentData = getEmployeesFromStorage();
      const now = new Date().toISOString();
      const newRecord: NhanVien.IRecord = {
        _id: `nv-${Date.now()}`,
        maNhanVien: generateEmployeeCode(currentData),
        createdAt: now,
        updatedAt: now,
        ...payload,
      };
      const nextData = [newRecord, ...currentData];
      saveEmployeesToStorage(nextData);
      setDanhSach(nextData);
      message.success('Thêm nhân viên thành công');
      return true;
    } catch (error) {
      message.error('Thêm nhân viên thất bại');
      return false;
    }
  };

  const updateNhanVien = async (id: string, payload: NhanVien.IFormValue) => {
    try {
      const currentData = getEmployeesFromStorage();
      const nextData = currentData.map((item) => {
        if (item._id !== id) return item;
        return { ...item, ...payload, updatedAt: new Date().toISOString() };
      });
      saveEmployeesToStorage(nextData);
      setDanhSach(nextData);
      message.success('Cập nhật nhân viên thành công');
      return true;
    } catch (error) {
      message.error('Cập nhật nhân viên thất bại');
      return false;
    }
  };

  const deleteNhanVien = async (recordDelete: NhanVien.IRecord) => {
    if (!canDeleteEmployee(recordDelete.trangThai)) {
      message.warning('Chỉ được xóa nhân viên ở trạng thái Thử việc hoặc Đã thôi việc');
      return false;
    }
    try {
      const currentData = getEmployeesFromStorage();
      const nextData = currentData.filter((item) => item._id !== recordDelete._id);
      saveEmployeesToStorage(nextData);
      setDanhSach(nextData);
      message.success('Xóa nhân viên thành công');
      return true;
    } catch (error) {
      message.error('Xóa nhân viên thất bại');
      return false;
    }
  };

  const filteredSortedData = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();
    return [...danhSach]
      .filter((item) => (chucVuFilter ? item.chucVu === chucVuFilter : true))
      .filter((item) => (phongBanFilter ? item.phongBan === phongBanFilter : true))
      .filter((item) => {
        if (!normalizedKeyword) return true;
        return (
          item.maNhanVien.toLowerCase().includes(normalizedKeyword) ||
          item.hoTen.toLowerCase().includes(normalizedKeyword)
        );
      })
      .sort((a, b) => b.luong - a.luong);
  }, [chucVuFilter, danhSach, keyword, phongBanFilter]);

  return {
    danhSach,
    loading,
    visibleForm,
    setVisibleForm,
    isEdit,
    setIsEdit,
    record,
    setRecord,
    keyword,
    setKeyword,
    chucVuFilter,
    setChucVuFilter,
    phongBanFilter,
    setPhongBanFilter,
    filteredSortedData,
    getDanhSach,
    addNhanVien,
    updateNhanVien,
    deleteNhanVien,
  };
};
