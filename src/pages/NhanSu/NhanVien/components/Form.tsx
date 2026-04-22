import MyDatePicker from '@/components/MyDatePicker';
import { nhanVienOptions } from '@/services/NhanSu/NhanVien';
import { Button, Form, Input, InputNumber, Select } from 'antd';
import { useEffect } from 'react';

interface IProps {
  visible: boolean;
  isEdit: boolean;
  record?: NhanVien.IRecord;
  nextCode: string;
  submiting?: boolean;
  onCancel: () => void;
  onSubmit: (value: NhanVien.IFormValue) => Promise<void>;
}

const FormNhanVien = (props: IProps) => {
  const [form] = Form.useForm<NhanVien.IFormValue>();
  const { visible, isEdit, record, onCancel, onSubmit, nextCode, submiting } = props;

  useEffect(() => {
    if (!visible) {
      form.resetFields();
      return;
    }
    if (isEdit && record) {
      form.setFieldsValue({
        hoTen: record.hoTen,
        chucVu: record.chucVu,
        phongBan: record.phongBan,
        luong: record.luong,
        trangThai: record.trangThai,
        ngayVaoLam: record.ngayVaoLam ?? null,
      });
      return;
    }
    form.resetFields();
  }, [form, isEdit, record, visible]);

  return (
    <Form form={form} layout="vertical" onFinish={onSubmit}>
      <Form.Item label="Mã nhân viên">
        <Input value={isEdit ? record?.maNhanVien : nextCode} disabled />
      </Form.Item>

      <Form.Item
        name="hoTen"
        label="Họ tên"
        rules={[
          { required: true, message: 'Bắt buộc' },
          { max: 50, message: 'Không quá 50 kí tự' },
          { pattern: /^[a-zA-ZÀ-ỹ\s]+$/, message: 'Họ tên không được chứa kí tự đặc biệt' },
        ]}
      >
        <Input placeholder="Nhập họ tên nhân viên" />
      </Form.Item>

      <Form.Item name="chucVu" label="Chức vụ" rules={[{ required: true, message: 'Bắt buộc' }]}>
        <Select
          placeholder="Chọn chức vụ"
          options={nhanVienOptions.chucVu.map((item) => ({ label: item, value: item }))}
        />
      </Form.Item>

      <Form.Item
        name="phongBan"
        label="Phòng ban"
        rules={[{ required: true, message: 'Bắt buộc' }]}
      >
        <Select
          placeholder="Chọn phòng ban"
          options={nhanVienOptions.phongBan.map((item) => ({ label: item, value: item }))}
        />
      </Form.Item>

      <Form.Item name="luong" label="Lương" rules={[{ required: true, message: 'Bắt buộc' }]}>
        <InputNumber
          placeholder="Nhập lương"
          min={0}
          style={{ width: '100%' }}
          formatter={(value) => `${value ?? ''}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
          parser={(value) => Number((value ?? '').replace(/\./g, ''))}
        />
      </Form.Item>

      <Form.Item
        name="trangThai"
        label="Trạng thái"
        rules={[{ required: true, message: 'Bắt buộc' }]}
      >
        <Select placeholder="Chọn trạng thái" options={nhanVienOptions.trangThai} />
      </Form.Item>

      <Form.Item name="ngayVaoLam" label="Ngày vào làm">
        <MyDatePicker saveFormat="YYYY-MM-DD" format="DD/MM/YYYY" />
      </Form.Item>

      <div className="form-footer">
        <Button type="primary" htmlType="submit" loading={submiting}>
          {isEdit ? 'Lưu lại' : 'Thêm mới'}
        </Button>
        <Button onClick={onCancel}>Hủy</Button>
      </div>
    </Form>
  );
};

export default FormNhanVien;
