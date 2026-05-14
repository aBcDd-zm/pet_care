"use client";

import { Send } from "lucide-react";
import type { FormEvent } from "react";

export function BookingForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    alert("预约信息已记录，门店会尽快联系你确认时间。");
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          你的称呼
          <input type="text" name="name" placeholder="例如：林小姐" />
        </label>
        <label>
          联系电话
          <input type="tel" name="phone" placeholder="138 0000 0000" />
        </label>
      </div>
      <div className="form-grid">
        <label>
          宠物类型
          <select name="pet" defaultValue="狗狗">
            <option>狗狗</option>
            <option>猫咪</option>
            <option>其他小宠</option>
          </select>
        </label>
        <label>
          预约服务
          <select name="service" defaultValue="基础洗护">
            <option>基础洗护</option>
            <option>造型修剪</option>
            <option>皮毛 SPA</option>
            <option>幼宠适应洗护</option>
          </select>
        </label>
      </div>
      <label>
        期望时间
        <input type="datetime-local" name="time" />
      </label>
      <label>
        备注
        <textarea
          name="note"
          placeholder="宠物年龄、体重、是否怕水、是否打结或有皮肤问题"
        />
      </label>
      <button className="btn btn-primary" type="submit">
        <Send aria-hidden="true" />
        提交预约
      </button>
    </form>
  );
}
