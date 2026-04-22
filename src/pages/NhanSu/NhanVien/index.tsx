import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  Button,
  Card,
  Col,
  Descriptions,
  Input,
  Modal,
  Popconfirm,
  Row,
  Select,
  Space,
  Table,
  Tag,
  Tooltip,
} from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useModel } from 'umi';
import {
  canDeleteEmployee,
  generateEmployeeCode,
  nhanVienOptions,
  TRANG_THAI_NHAN_VIEN,
} from '@/services/NhanSu/NhanVien';
import FormNhanVien from './components/Form';

const statusColorMap: Record<NhanVien.ETrangThaiNhanVien, string> = {
  [TRANG_THAI_NHAN_VIEN.THU_VIEC]: 'processing',
  [TRANG_THAI_NHAN_VIEN.DA_KY_HOP_DONG]: 'success',
  [TRANG_THAI_NHAN_VIEN.NGHI_PHEP]: 'warning',
  [TRANG_THAI_NHAN_VIEN.DA_THOI_VIEC]: 'default',
};

const statusLabelMap: Record<NhanVien.ETrangThaiNhanVien, string> = {
  [TRANG_THAI_NHAN_VIEN.THU_VIEC]: 'Thử việc',
  [TRANG_THAI_NHAN_VIEN.DA_KY_HOP_DONG]: 'Đã ký hợp đồng',
  [TRANG_THAI_NHAN_VIEN.NGHI_PHEP]: 'Nghỉ phép',
  [TRANG_THAI_NHAN_VIEN.DA_THOI_VIEC]: 'Đã thôi việc',
};

const NhanVienPage = () => {
  const {
    danhSach,
    filteredSortedData,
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
    getDanhSach,
    addNhanVien,
    updateNhanVien,
    deleteNhanVien,
  } = useModel('nhansu.nhanvien');
  const [formSubmiting, setFormSubmiting] = useState(false);

  useEffect(() => {
    getDanhSach();
  }, []);

  const nextCode = useMemo(() => generateEmployeeCode(danhSach), [danhSach]);

  const overview = useMemo(() => {
    const result = {
      tong: filteredSortedData.length,
      thuViec: 0,
      daKyHopDong: 0,
      nghiPhep: 0,
      daThoiViec: 0,
    };
    filteredSortedData.forEach((item) => {
      if (item.trangThai === TRANG_THAI_NHAN_VIEN.THU_VIEC) result.thuViec += 1;
      if (item.trangThai === TRANG_THAI_NHAN_VIEN.DA_KY_HOP_DONG) result.daKyHopDong += 1;
      if (item.trangThai === TRANG_THAI_NHAN_VIEN.NGHI_PHEP) result.nghiPhep += 1;
      if (item.trangThai === TRANG_THAI_NHAN_VIEN.DA_THOI_VIEC) result.daThoiViec += 1;
    });
    return result;
  }, [filteredSortedData]);

  const handleOpenCreate = () => {
    setIsEdit(false);
    setRecord(undefined);
    setVisibleForm(true);
  };

  const handleOpenEdit = (row: NhanVien.IRecord) => {
    setIsEdit(true);
    setRecord(row);
    setVisibleForm(true);
  };

  const handleDelete = async (row: NhanVien.IRecord) => {
    await deleteNhanVien(row);
  };

  const handleSubmit = async (values: NhanVien.IFormValue) => {
    setFormSubmiting(true);
    let ok = false;
    if (isEdit && record) {
      ok = await updateNhanVien(record._id, values);
    } else {
      ok = await addNhanVien(values);
    }
    setFormSubmiting(false);
    if (ok) setVisibleForm(false);
  };

  const columns = [
    {
      title: 'Mã nhân viên',
      dataIndex: 'maNhanVien',
      key: 'maNhanVien',
      width: 140,
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      key: 'hoTen',
      width: 200,
    },
    {
      title: 'Chức vụ',
      dataIndex: 'chucVu',
      key: 'chucVu',
      width: 180,
    },
    {
      title: 'Phòng ban',
      dataIndex: 'phongBan',
      key: 'phongBan',
      width: 180,
    },
    {
      title: 'Lương',
      dataIndex: 'luong',
      key: 'luong',
      width: 160,
      sorter: (a: NhanVien.IRecord, b: NhanVien.IRecord) => b.luong - a.luong,
      defaultSortOrder: 'descend' as const,
      render: (value: number) => `${value.toLocaleString('vi-VN')} VNĐ`,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      width: 180,
      render: (value: NhanVien.ETrangThaiNhanVien) => (
        <Tag color={statusColorMap[value]}>{statusLabelMap[value]}</Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 120,
      fixed: 'right' as const,
      render: (_: unknown, row: NhanVien.IRecord) => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button type="link" icon={<EditOutlined />} onClick={() => handleOpenEdit(row)} />
          </Tooltip>
          <Tooltip
            title={
              canDeleteEmployee(row.trangThai)
                ? 'Xóa nhân viên'
                : 'Chỉ xóa khi ở trạng thái Thử việc hoặc Đã thôi việc'
            }
          >
            <Popconfirm
              title="Xác nhận xóa nhân viên?"
              icon={<ExclamationCircleOutlined style={{ color: 'red' }} />}
              onConfirm={() => handleDelete(row)}
              okText="Xóa"
              cancelText="Hủy"
              disabled={!canDeleteEmployee(row.trangThai)}
            >
              <Button
                type="link"
                danger
                icon={<DeleteOutlined />}
                disabled={!canDeleteEmployee(row.trangThai)}
              />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <Card title="Quản lý nhân viên">
      <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
        <Col xs={24} md={8}>
          <Input
            placeholder="Tìm theo mã hoặc họ tên"
            allowClear
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </Col>
        <Col xs={24} md={6}>
          <Select
            placeholder="Lọc theo chức vụ"
            allowClear
            value={chucVuFilter}
            onChange={(value) => setChucVuFilter(value)}
            style={{ width: '100%' }}
            options={nhanVienOptions.chucVu.map((item) => ({ label: item, value: item }))}
          />
        </Col>
        <Col xs={24} md={6}>
          <Select
            placeholder="Lọc theo phòng ban"
            allowClear
            value={phongBanFilter}
            onChange={(value) => setPhongBanFilter(value)}
            style={{ width: '100%' }}
            options={nhanVienOptions.phongBan.map((item) => ({ label: item, value: item }))}
          />
        </Col>
        <Col xs={24} md={4}>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleOpenCreate} block>
            Thêm mới
          </Button>
        </Col>
      </Row>

      <Card size="small" style={{ marginBottom: 16 }}>
        <Descriptions title="Thống kê nhanh" column={{ xs: 1, md: 5 }}>
          <Descriptions.Item label="Tổng số">{overview.tong}</Descriptions.Item>
          <Descriptions.Item label="Thử việc">{overview.thuViec}</Descriptions.Item>
          <Descriptions.Item label="Đã ký HĐ">{overview.daKyHopDong}</Descriptions.Item>
          <Descriptions.Item label="Nghỉ phép">{overview.nghiPhep}</Descriptions.Item>
          <Descriptions.Item label="Đã thôi việc">{overview.daThoiViec}</Descriptions.Item>
        </Descriptions>
      </Card>

      <Table<NhanVien.IRecord>
        rowKey="_id"
        loading={loading}
        dataSource={filteredSortedData}
        columns={columns}
        bordered
        scroll={{ x: 1100 }}
      />

      <Modal
        destroyOnClose
        visible={visibleForm}
        footer={null}
        title={isEdit ? 'Chỉnh sửa nhân viên' : 'Thêm mới nhân viên'}
        onCancel={() => setVisibleForm(false)}
      >
        <FormNhanVien
          visible={visibleForm}
          isEdit={isEdit}
          record={record}
          nextCode={nextCode}
          submiting={formSubmiting}
          onCancel={() => setVisibleForm(false)}
          onSubmit={handleSubmit}
        />
      </Modal>
    </Card>
  );
};

export default NhanVienPage;
